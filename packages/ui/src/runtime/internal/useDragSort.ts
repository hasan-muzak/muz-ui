import { nextTick, ref, shallowRef } from 'vue'

/**
 * Putting things in order by dragging them, or with the keyboard: the engine under
 * `MSortableList` and `MKanban`.
 *
 * Every list a thing can be dropped into is a container. Containers with the same
 * `group` trade things. The engine never moves an element: while a thing is dragged,
 * each container shows `view()`, its list with the thing taken out of where it was
 * and put in where it would land. Vue renders that, so the DOM never disagrees with
 * the data. On the drop the containers get their new lists through `update`.
 *
 * A pointer drag shows the thing lifted under the pointer (the component draws it
 * from `drag`) and a placeholder where it would land. With the keyboard the thing
 * itself moves and keeps the focus.
 *
 * Not exported: our own components' engine.
 */

export type SortKey = string | number

/** A place in a container: its id and an index in its list. */
export interface SortPlace {
  container: string
  index: number
}

/** A finished move, from where the thing was to where it is now, with the names of the containers. */
export interface SortMove {
  item: unknown
  from: SortPlace & { name?: string }
  to: SortPlace & { name?: string }
}

/** What is read out while things move. Positions count from 1. */
export interface SortMessages {
  /** Read when a thing is picked up with the keyboard. */
  pickedUp: (name: string, position: number, total: number) => string
  /** Read after every step. `place` is the list it is in, when there is more than one. */
  moved: (name: string, position: number, total: number, place?: string) => string
  /** Read on the drop. */
  dropped: (name: string, position: number, total: number, place?: string) => string
  /** Read when the move is taken back. */
  cancelled: (name: string) => string
}

export const SORT_MESSAGES: SortMessages = {
  pickedUp: (name, position, total) => `Picked up ${name}, at ${position} of ${total}. Use the arrow keys to move it, Space to drop it, Escape to cancel.`,
  moved: (name, position, total, place) => place
    ? `${name} is in ${place}, at ${position} of ${total}.`
    : `${name} is at ${position} of ${total}.`,
  dropped: (name, position, total, place) => place
    ? `Dropped ${name} in ${place}, at ${position} of ${total}.`
    : `Dropped ${name} at ${position} of ${total}.`,
  cancelled: name => `Move cancelled. ${name} is back where it was.`,
}

export interface SortContainer {
  /** Unique on the page. */
  id: string
  /** Containers with the same group trade things. */
  group: string
  /** The component it belongs to. A move is reported once per component. */
  owner: symbol
  /** Its name, read out when a thing moves into it. Only when there is more than one. */
  label?: () => string | undefined
  /** Its name in `SortMove`. */
  name?: () => string | undefined
  /** The element around the rows: where a thing can be dropped. */
  area: () => HTMLElement | null | undefined
  /** The element whose children are the rows, each with `data-mz-sort-key`. */
  rows: () => HTMLElement | null | undefined
  items: () => readonly unknown[]
  keyOf: (item: unknown) => SortKey
  nameOf: (item: unknown) => string
  /** Can not be picked up. */
  locked: (item: unknown) => boolean
  messages: () => SortMessages
  /**
   * Its new list, after a drop. A component with more than one container keeps it until
   * `moved`: in a controlled component the first new list is not back yet when the second comes.
   */
  update: (items: unknown[]) => void
  /** Told once per component, after `update` on each of its containers. */
  moved: (move: SortMove) => void
}

/** The thing being moved. */
export interface SortDrag {
  item: unknown
  key: SortKey
  from: SortPlace
  to: SortPlace
  /** Moved with the keyboard: no lifted copy, the thing itself moves. */
  keyboard: boolean
  /** Where the lifted copy is: its top-left corner, in the viewport. */
  x: number
  y: number
  width: number
  height: number
}

export interface SortEntry {
  item: unknown
  key: SortKey
  /** Where a dragged thing will land. */
  placeholder: boolean
  /** The thing moved with the keyboard. */
  lifted: boolean
}

// Shared by every container on the page: one thing moves at a time. Only changed by
// people's pointers and keys, which the server never sees.
const containers = new Map<string, SortContainer>()
const drag = shallowRef<SortDrag | null>(null)
/** What the last move said, and which component says it. */
const announcement = ref<{ owner: symbol, text: string } | null>(null)

/** Mouse and pen: how far the pointer goes before a press becomes a drag. */
const THRESHOLD = 4
/** Touch on a row that is also the handle: how long to hold before it lifts, so the page can still scroll. */
const HOLD = 250
/** How near an edge the pointer scrolls, in pixels, and how fast at most per frame. */
const EDGE = 48
const SPEED = 16

function container(id: string): SortContainer | undefined {
  return containers.get(id)
}

/** The containers of a group, in the order they are in the page. */
function groupOf(group: string): SortContainer[] {
  return [
    ...containers.values(),
  ]
    .filter(each => each.group === group && each.area())
    .sort((a, b) => a.area()!.compareDocumentPosition(b.area()!) & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : 1)
}

function indexOfKey(items: readonly unknown[], of: SortContainer, key: SortKey): number {
  return items.findIndex(item => of.keyOf(item) === key)
}

/** How many places there are in a container for the dragged thing. */
function placesIn(target: SortContainer, current: SortDrag): number {
  const items = target.items()
  const inside = indexOfKey(items, target, current.key) >= 0
  return inside
    ? items.length
    : items.length + 1
}

function say(owner: symbol, text: string): void {
  announcement.value = { owner, text }
}

function placeName(current: SortDrag): string | undefined {
  const to = container(current.to.container)
  // A name only helps when there is more than one place to be.
  if (!to || groupOf(to.group).length < 2)
    return undefined
  return to.label?.()
}

function sayMoved(current: SortDrag, kind: 'moved' | 'dropped'): void {
  const from = container(current.from.container)
  const to = container(current.to.container)
  if (!from || !to)
    return
  say(from.owner, from.messages()[kind](from.nameOf(current.item), current.to.index + 1, placesIn(to, current), placeName(current)))
}

/** The rows of a container while a thing moves: taken out where it was, put in where it lands. */
function view(of: SortContainer): SortEntry[] {
  const entries: SortEntry[] = of.items().map(item => ({
    item,
    key: of.keyOf(item),
    placeholder: false,
    lifted: false,
  }))
  const current = drag.value
  if (!current)
    return entries
  const rest = current.from.container === of.id
    ? entries.filter(entry => entry.key !== current.key)
    : entries
  if (current.to.container !== of.id)
    return rest
  const index = Math.max(0, Math.min(current.to.index, rest.length))
  rest.splice(index, 0, {
    item: current.item,
    key: current.key,
    placeholder: !current.keyboard,
    lifted: current.keyboard,
  })
  return rest
}

/** Puts the dragged thing in its new place, in the data. */
function commit(current: SortDrag): void {
  const from = container(current.from.container)
  const to = container(current.to.container)
  if (!from || !to)
    return
  if (from === to) {
    if (current.from.index === current.to.index)
      return
    const items = from.items().filter(item => from.keyOf(item) !== current.key)
    items.splice(current.to.index, 0, current.item)
    from.update(items)
  }
  else {
    from.update(from.items().filter(item => from.keyOf(item) !== current.key))
    const items = [
      ...to.items(),
    ]
    items.splice(current.to.index, 0, current.item)
    to.update(items)
  }
  const move: SortMove = {
    item: current.item,
    from: {
      ...current.from,
      name: from.name?.(),
    },
    to: {
      ...current.to,
      name: to.name?.(),
    },
  }
  from.moved(move)
  if (to.owner !== from.owner)
    to.moved(move)
}

/**
 * Back on the handle of the thing that moved, in the container it is in now. A row that
 * left another container may still be fading out there, so that one is looked in first.
 */
function focusOn(key: SortKey, where?: string): void {
  void nextTick(() => {
    const first = where
      ? container(where)
      : undefined
    const order = first
      ? [
          first,
          ...[
            ...containers.values(),
          ].filter(each => each !== first),
        ]
      : [
          ...containers.values(),
        ]
    for (const each of order) {
      const rows = each.rows()
      if (!rows)
        continue
      for (const handle of rows.querySelectorAll<HTMLElement>('[data-mz-sort-handle]')) {
        if (handle.dataset.mzSortHandle === String(key) && !handle.closest('[class*="-leave-"]')) {
          handle.focus({ preventScroll: false })
          return
        }
      }
    }
  })
}

// ---- Pointer ----

let stopPointer: (() => void) | undefined

/** The place under the pointer, or none when it is outside every container. */
function placeAt(x: number, y: number, current: SortDrag): SortPlace | undefined {
  const source = container(current.from.container)
  if (!source)
    return undefined
  for (const each of groupOf(source.group)) {
    const area = each.area()!
    const box = area.getBoundingClientRect()
    if (x < box.left || x > box.right || y < box.top || y > box.bottom)
      continue
    const rows = each.rows()
    if (!rows)
      return { container: each.id, index: 0 }
    // Measured without transforms, which move rows while they make room: else the place flickers.
    const top = rows.getBoundingClientRect().top - rows.scrollTop
    let index = 0
    for (const row of rows.children as HTMLCollectionOf<HTMLElement>) {
      if (row.dataset.mzSortKey === undefined || row.dataset.mzSortKey === String(current.key))
        continue
      if (top + offsetIn(row, rows) + row.offsetHeight / 2 < y)
        index++
    }
    return { container: each.id, index }
  }
  return undefined
}

/** A row's top inside the element around it, counted without transforms. */
function offsetIn(row: HTMLElement, rows: HTMLElement): number {
  return row.offsetParent === rows
    ? row.offsetTop
    : row.offsetTop - rows.offsetTop
}

function scrollers(from: HTMLElement | null | undefined): Element[] {
  const found: Element[] = []
  for (let el = from; el; el = el.parentElement) {
    const style = getComputedStyle(el)
    if (/auto|scroll/.test(style.overflowX + style.overflowY))
      found.push(el)
  }
  found.push(document.scrollingElement ?? document.documentElement)
  return found
}

/** How far to scroll along one axis: faster the nearer the edge. */
function speed(at: number, start: number, end: number): number {
  if (at < start + EDGE)
    return -Math.ceil(SPEED * (1 - Math.max(0, at - start) / EDGE))
  if (at > end - EDGE)
    return Math.ceil(SPEED * (1 - Math.max(0, end - at) / EDGE))
  return 0
}

export interface PointerStart {
  event: PointerEvent
  container: string
  item: unknown
  /** The row: its size and place become the lifted copy's. */
  row: HTMLElement
  /** The row itself is the handle, so on touch it lifts after a hold, not at once. */
  wholeRow: boolean
}

/** A press on a handle. It becomes a drag once the pointer moves, or after a hold on touch. */
function pointerDown({ event, container: id, item, row, wholeRow }: PointerStart): void {
  const of = container(id)
  if (!of || drag.value || event.button !== 0 || !event.isPrimary || of.locked(item))
    return
  // A link, button or field inside the row works as it always does.
  const control = (event.target as Element).closest('a, button, input, select, textarea, label, [contenteditable=""], [contenteditable="true"]')
  if (control && control !== event.currentTarget && (event.currentTarget as Element).contains(control))
    return
  const startX = event.clientX
  const startY = event.clientY
  const touch = event.pointerType === 'touch'
  let pointerX = startX
  let pointerY = startY
  let started = false
  let frame = 0
  let hold: ReturnType<typeof setTimeout> | undefined
  const grab = row.getBoundingClientRect()

  function begin(): void {
    started = true
    const index = indexOfKey(of!.items(), of!, of!.keyOf(item))
    drag.value = {
      item,
      key: of!.keyOf(item),
      from: { container: id, index },
      to: { container: id, index },
      keyboard: false,
      x: grab.left + pointerX - startX,
      y: grab.top + pointerY - startY,
      width: grab.width,
      height: grab.height,
    }
    window.getSelection()?.removeAllRanges()
    frame = requestAnimationFrame(scroll)
  }

  function follow(): void {
    const current = drag.value
    if (!current)
      return
    const to = placeAt(pointerX, pointerY, current) ?? current.to
    drag.value = {
      ...current,
      to,
      x: grab.left + pointerX - startX,
      y: grab.top + pointerY - startY,
    }
  }

  function scroll(): void {
    const current = drag.value
    if (!current)
      return
    let moved = false
    const target = container(current.to.container)
    // From the rows up: a column's own list scrolls, then the board, then the page.
    for (const el of scrollers(target?.rows() ?? target?.area())) {
      const page = el === document.scrollingElement || el === document.documentElement
      const box = page
        ? {
            left: 0,
            top: 0,
            right: window.innerWidth,
            bottom: window.innerHeight,
          }
        : el.getBoundingClientRect()
      const dx = el.scrollWidth > el.clientWidth
        ? speed(pointerX, box.left, box.right)
        : 0
      const dy = el.scrollHeight > el.clientHeight
        ? speed(pointerY, box.top, box.bottom)
        : 0
      if (dx || dy) {
        const before = el.scrollLeft + el.scrollTop
        el.scrollBy(dx, dy)
        moved ||= el.scrollLeft + el.scrollTop !== before
      }
    }
    if (moved)
      follow()
    frame = requestAnimationFrame(scroll)
  }

  function onMove(next: PointerEvent): void {
    if (next.pointerId !== event.pointerId)
      return
    pointerX = next.clientX
    pointerY = next.clientY
    if (!started) {
      const far = Math.hypot(pointerX - startX, pointerY - startY)
      if (touch && wholeRow) {
        // Moving before the hold is over scrolls the page.
        if (far > 8)
          stop()
        return
      }
      if (far < THRESHOLD)
        return
      begin()
    }
    follow()
  }

  function onUp(next: PointerEvent): void {
    if (next.pointerId !== event.pointerId)
      return
    const current = drag.value
    stop()
    if (started && current)
      finish(current)
  }

  function onCancel(): void {
    const current = drag.value
    stop()
    if (started && current)
      abandon(current, false)
  }

  function onKey(key: KeyboardEvent): void {
    if (key.key === 'Escape' && started) {
      key.preventDefault()
      onCancel()
    }
  }

  // While dragging on touch, the page must not scroll under the finger.
  function onTouchMove(touchEvent: TouchEvent): void {
    if (started)
      touchEvent.preventDefault()
  }

  function stop(): void {
    clearTimeout(hold)
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onCancel)
    window.removeEventListener('keydown', onKey, true)
    window.removeEventListener('touchmove', onTouchMove)
    stopPointer = undefined
  }

  stopPointer?.()
  stopPointer = stop
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onCancel)
  window.addEventListener('keydown', onKey, true)
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  if (touch) {
    if (wholeRow)
      hold = setTimeout(begin, HOLD)
    else
      begin()
  }
}

/** A pointer drag has just ended: the click that follows the release is not a press. */
let dropped = false

function finish(current: SortDrag): void {
  // Said first: the lists are only new once the components have them back.
  sayMoved(current, 'dropped')
  drag.value = null
  commit(current)
  if (!current.keyboard) {
    dropped = true
    setTimeout(() => {
      dropped = false
    })
  }
}

function abandon(current: SortDrag, refocus: boolean): void {
  drag.value = null
  const from = container(current.from.container)
  if (from)
    say(from.owner, from.messages().cancelled(from.nameOf(current.item)))
  if (refocus)
    focusOn(current.key, current.from.container)
}

// ---- Keyboard ----

/**
 * A key on a handle. Space or Enter picks the thing up and drops it, the arrows move
 * it, Escape takes it back. Returns whether the key was used.
 */
function keyDown(event: KeyboardEvent, id: string, item: unknown, options: { enterPicksUp?: boolean } = {}): boolean {
  const of = container(id)
  if (!of)
    return false
  const current = drag.value
  const key = of.keyOf(item)
  const pick = event.key === ' ' || (event.key === 'Enter' && options.enterPicksUp !== false)

  if (!current) {
    if (!pick || of.locked(item))
      return false
    const index = indexOfKey(of.items(), of, key)
    drag.value = {
      item,
      key,
      from: { container: id, index },
      to: { container: id, index },
      keyboard: true,
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    }
    say(of.owner, of.messages().pickedUp(of.nameOf(item), index + 1, of.items().length))
    focusOn(key, id)
    // A press elsewhere drops it where it is, rather than leaving it lifted.
    const away = (press: PointerEvent): void => {
      const now = drag.value
      if (now?.keyboard && now.key === key && !(press.target as Element).closest?.(`[data-mz-sort-handle]`))
        finish(now)
      if (drag.value?.keyboard !== true)
        window.removeEventListener('pointerdown', away, true)
    }
    window.addEventListener('pointerdown', away, true)
    return true
  }
  if (!current.keyboard || current.key !== key)
    return false

  if (event.key === ' ' || event.key === 'Enter') {
    finish(current)
    focusOn(key, current.to.container)
    return true
  }
  if (event.key === 'Escape') {
    abandon(current, true)
    return true
  }
  if (event.key === 'Tab') {
    // Leaving the handle drops the thing where it is, rather than leaving it lifted.
    finish(current)
    return false
  }

  const target = container(current.to.container)
  if (!target)
    return false
  const rtl = getComputedStyle(target.area() ?? document.documentElement).direction === 'rtl'
  const step = ({
    ArrowUp: -1,
    ArrowDown: 1,
    ArrowLeft: rtl
      ? 1
      : -1,
    ArrowRight: rtl
      ? -1
      : 1,
  } as Record<string, number>)[event.key]
  if (step === undefined)
    return false

  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    const index = Math.max(0, Math.min(current.to.index + step, placesIn(target, current) - 1))
    if (index !== current.to.index) {
      drag.value = {
        ...current,
        to: { container: target.id, index },
      }
      sayMoved(drag.value, 'moved')
      focusOn(key, target.id)
    }
    return true
  }

  // Left and right: into the container before or after, at the same height where it can.
  const group = groupOf(target.group)
  const next = group[group.indexOf(target) + step]
  if (next) {
    const moved: SortDrag = {
      ...current,
      to: { container: next.id, index: 0 },
    }
    moved.to.index = Math.min(current.to.index, placesIn(next, moved) - 1)
    drag.value = moved
    sayMoved(moved, 'moved')
    focusOn(key, next.id)
  }
  return true
}

/** Leaving the page or the component in the middle of a move takes it back. */
function cancelFor(id: string): void {
  const current = drag.value
  if (current && (current.from.container === id || current.to.container === id)) {
    stopPointer?.()
    drag.value = null
  }
}

/** One component's way into the engine: register its containers, read the state. */
export function useDragSort() {
  return {
    drag,
    announcement,
    register(of: SortContainer): () => void {
      containers.set(of.id, of)
      return () => {
        cancelFor(of.id)
        containers.delete(of.id)
      }
    },
    /** Works before the container is registered, so the server renders its rows. */
    view,
    pointerDown,
    keyDown,
    /** The click after a drag's release: not a press of the thing. */
    wasDragged: () => dropped,
  }
}
