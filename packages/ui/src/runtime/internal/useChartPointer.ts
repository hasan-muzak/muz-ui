import type { Ref } from 'vue'
import { onClickOutside, useEventListener } from '@vueuse/core'
import { computed, ref, watch } from 'vue'

interface Place {
  x: number
  y: number
}

/**
 * Pointing at one of the things a chart shows, with a mouse, a finger or the keys. All
 * charts do it the same way: the plot is a `slider` whose values are the things, because
 * that is what a screen reader can walk along and hear as text.
 */
export function useChartPointer(options: {
  plot: Readonly<Ref<HTMLElement | null>>
  /** What is pointed at. Another chart can set it too. */
  active: Ref<number | null>
  count: () => number
  enabled: () => boolean
  /** What is below the pointer. */
  indexAt: (event: PointerEvent) => number | undefined
  /** Where the tooltip goes, on the screen. Without an event it was reached with the keys. */
  placeOf: (index: number, event?: PointerEvent) => Place
  /** What a screen reader says. */
  spoken: (index: number) => string
  choose: (index: number) => void
  /** They go down the page, so the arrow down is the next one. */
  isVertical?: () => boolean
  /** In a circle the first comes after the last, and the keys begin at the first. */
  isRound?: boolean
  /** Things in rows of this many, as tiles: up and down go a row, and the keys begin at the first. */
  columns?: () => number
}) {
  const { plot, active, count, enabled, isRound } = options
  /** Someone points at this chart. The tooltip is only here. */
  const isHere = ref(false)
  const pointer = ref<Place>({ x: 0, y: 0 })
  const current = computed(() => active.value !== null && active.value >= 0 && active.value < count() && enabled()
    ? active.value
    : undefined)
  const start = (): number => isRound || options.columns
    ? 0
    : count() - 1

  /** In rows of tiles: a row up or down, the ends of a row, the first or last row. Past an edge it stays. */
  function inGrid(key: string, from: number, last: number, columns: number): number | undefined {
    const column = from % columns
    const next = ({
      ArrowLeft: column > 0
        ? from - 1
        : from,
      ArrowRight: column < columns - 1
        ? from + 1
        : from,
      ArrowUp: from - columns,
      ArrowDown: from + columns,
      Home: from - column,
      End: from - column + columns - 1,
      PageUp: column,
      PageDown: last - last % columns + column,
    } as Record<string, number>)[key]
    if (next === undefined)
      return undefined
    return next < 0 || next > last
      ? from
      : next
  }

  function leave(): void {
    if (!isHere.value)
      return
    isHere.value = false
    active.value = null
  }
  function goTo(index: number, event?: PointerEvent): void {
    active.value = index
    isHere.value = true
    pointer.value = options.placeOf(index, event)
  }
  function choose(): void {
    if (current.value !== undefined)
      options.choose(current.value)
  }
  function onPointer(event: PointerEvent): void {
    if (!enabled())
      return
    const index = options.indexAt(event)
    if (index === undefined)
      leave()
    else
      goTo(index, event)
  }
  function onKey(event: KeyboardEvent): void {
    if (!enabled())
      return
    const last = count() - 1
    const from = current.value ?? start()
    const page = Math.max(1, Math.round(last / 10))
    const down = options.isVertical?.() || isRound
      ? 1
      : -1
    const columns = options.columns?.()
    const next = columns
      ? inGrid(event.key, from, last, columns)
      : ({
          ArrowLeft: from - 1,
          ArrowRight: from + 1,
          ArrowUp: from - down,
          ArrowDown: from + down,
          PageUp: from + page,
          PageDown: from - page,
          Home: 0,
          End: last,
        } as Record<string, number>)[event.key]
    if (event.key === 'Escape' && isHere.value) {
      event.stopPropagation()
      leave()
    }
    else if (event.key === 'Enter') {
      choose()
    }
    else if (next !== undefined) {
      event.preventDefault()
      goTo(isRound
        ? (next + count()) % count()
        : Math.max(0, Math.min(last, next)))
    }
  }

  onClickOutside(plot, leave)
  useEventListener('scroll', leave, { passive: true, capture: true })
  // Fewer than before.
  watch(count, (length) => {
    if (active.value !== null && active.value >= length)
      active.value = null
  })

  return {
    isHere,
    pointer,
    current,
    leave,
    /** For the plot: `v-bind`. */
    attributes: computed(() => enabled()
      ? {
          'role': 'slider',
          'tabindex': 0,
          'aria-orientation': options.isVertical?.()
            ? 'vertical' as const
            : 'horizontal' as const,
          'aria-valuemin': 0,
          'aria-valuemax': count() - 1,
          'aria-valuenow': current.value ?? start(),
          'aria-valuetext': options.spoken(current.value ?? start()),
        }
      : { role: 'img' }),
    /** For the plot: `v-on`. */
    listeners: {
      pointermove: onPointer,
      pointerdown: onPointer,
      pointerleave: (event: PointerEvent) => {
        // After a tap it stays, until someone taps elsewhere.
        if (event.pointerType === 'mouse')
          leave()
      },
      keydown: onKey,
      focus: () => {
        if (plot.value!.matches(':focus-visible') && enabled())
          goTo(current.value ?? start())
      },
      blur: leave,
      click: choose,
    },
  }
}
