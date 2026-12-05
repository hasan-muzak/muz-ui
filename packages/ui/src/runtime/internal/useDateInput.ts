import type { ComputedRef, ShallowRef } from 'vue'
import type { DateFormat, DateSection, SectionType, SectionValues } from '../utils/date-format'
import { computed, nextTick, onMounted, shallowRef, watch } from 'vue'
import { boundsOf, completeYear, readText, showSection } from '../utils/date-format'
import { toLatinDigits } from '../utils/number'

export interface DateInput {
  input: Readonly<ShallowRef<HTMLInputElement | undefined>>
  /** For `:ref`. */
  attach: (el: unknown) => void
  values: ShallowRef<SectionValues>
  text: ComputedRef<string>
  isEmpty: ComputedRef<boolean>
  /** Nothing is missing. */
  isFull: ComputedRef<boolean>
  /** The section that the keys change, while it has focus. */
  section: ComputedRef<DateSection | undefined>
  /** Takes what was typed so far as it is. */
  finish: () => void
  clear: () => void
  /** Moves focus to its first or last section. */
  enter: (from: 'start' | 'end') => void
  /** Makes the element show what it should. */
  sync: () => void
  bind: Record<string, unknown>
}

const ALL = -2
const NONE = -1

/**
 * One native text input with a date, of which always one section is selected: the
 * month, the day. Digits fill it in and go on to the next one. So it is as quick as
 * typing and can hold nothing but a date, or a part of one.
 *
 * Nothing that is typed stays in the element. It is read, and the text is made again.
 */
export function useDateInput(options: {
  format: () => DateFormat
  /** Empty sections are shown, also when nothing is filled in. */
  isShown: () => boolean
  canChange: () => boolean
  /** Minutes from one to the next with the arrow keys. */
  minuteStep: () => number
  /** Where the arrow keys start in an empty section. */
  now: () => SectionValues
  onChange: () => void
  /** Out of the first or last section. */
  onLeave: (to: 'before' | 'after') => void
}): DateInput {
  const input = shallowRef<HTMLInputElement>()
  const values = shallowRef<SectionValues>({})
  const active = shallowRef(NONE)
  /** Digits in the section that may get more. */
  const typed = shallowRef('')

  const sections = computed(() => options.format().sections)
  const section = computed(() => sections.value[active.value])
  const isEmpty = computed(() => !typed.value && sections.value.every(({ type }) => values.value[type] === undefined))
  const isFull = computed(() => sections.value.every(({ type }) => values.value[type] !== undefined))
  const pieces = computed(() => {
    const format = options.format()
    return format.parts.map((part) => {
      if (typeof part === 'string')
        return part
      if (typed.value && part === section.value)
        return format.show(Number(typed.value), part.length)
      const value = values.value[part.type]
      return value === undefined
        ? part.hint
        : showSection(part, value, format)
    })
  })
  const text = computed(() => isEmpty.value && !options.isShown()
    ? ''
    : pieces.value.join(''))
  /** Where each section is in the text. */
  const places = computed(() => {
    let at = 0
    return options.format().parts.flatMap((part, index) => {
      const from = at
      at += pieces.value[index]!.length
      return typeof part === 'string'
        ? []
        : [
            { from, to: at },
          ]
    })
  })

  /** What is in the element, as far as we know. */
  let shown = ''
  function sync(): void {
    const el = input.value
    if (!el)
      return
    shown = text.value
    if (el.value !== shown)
      el.value = shown
    // Safari moves focus to whatever has its text selected.
    if (document.activeElement !== el || !shown || active.value === NONE)
      return
    const { from, to } = active.value === ALL
      ? { from: 0, to: shown.length }
      : places.value[active.value]!
    if (el.selectionStart !== from || el.selectionEnd !== to)
      el.setSelectionRange(from, to)
  }
  watch([text, active], sync, { flush: 'post' })

  /* ── Changes ── */

  function put(next: SectionValues): void {
    if (JSON.stringify(next) === JSON.stringify(values.value))
      return
    values.value = next
    options.onChange()
  }
  function set(type: SectionType, value: number | undefined): void {
    const next = { ...values.value }
    if (value === undefined)
      delete next[type]
    else
      next[type] = value
    // Hour and half of the day say the same thing.
    if (type === 'dayPeriod' && value !== undefined && next.hour !== undefined)
      next.hour = next.hour % 12 + value * 12
    if (type === 'hour' && value !== undefined && !options.format().hour12)
      next.dayPeriod = Number(value >= 12)
    put(next)
  }
  function finish(): void {
    const digits = typed.value
    typed.value = ''
    if (digits && section.value?.type === 'year' && digits.length < 4) {
      set('year', digits.length <= 2
        ? completeYear(Number(digits))
        : undefined)
    }
  }
  function go(index: number): void {
    finish()
    if (index >= sections.value.length)
      return void options.onLeave('after')
    if (index < 0)
      return void options.onLeave('before')
    active.value = index
  }
  function clear(): void {
    typed.value = ''
    put({})
    if (active.value === ALL)
      active.value = 0
  }

  function typeDigit(digit: string): void {
    const { type, length } = section.value!
    if (type === 'dayPeriod')
      return
    const { hour12 } = options.format()
    const isHour12 = type === 'hour' && hour12
    const [min, max] = boundsOf(type)
    let digits = typed.value + digit
    if (digits.length > length || Number(digits) > max)
      digits = digit
    typed.value = digits
    const number = Number(digits)
    const isDone = digits.length === length
    if (type === 'year') {
      if (isDone) {
        set('year', number >= min
          ? number
          : undefined)
      }
    }
    else if (isHour12 && number >= 1 && number <= 12) {
      set('hour', number % 12 + 12 * (values.value.dayPeriod ?? 0))
    }
    // `15` is three in the afternoon here as well.
    else if (isHour12 && (number > 12 || isDone)) {
      put({
        ...values.value,
        hour: number,
        dayPeriod: Number(number >= 12),
      })
    }
    else {
      set(type, number >= min && !isHour12
        ? number
        : undefined)
    }
    // Another digit would be too much.
    if (isDone || (type !== 'year' && number * 10 > (isHour12
      ? 12
      : max))) {
      go(active.value + 1)
      typed.value = ''
    }
  }
  function type(data: string): void {
    if (!options.canChange())
      return
    if (active.value === ALL)
      clear()
    if (active.value === NONE)
      active.value = 0
    for (const char of toLatinDigits(data)) {
      if (/\d/.test(char)) {
        typeDigit(char)
        continue
      }
      if (section.value?.type === 'dayPeriod') {
        const typedPeriod = char.toLowerCase()
        const names = options.format().periods.map(name => name.toLowerCase())
        // The first letter in which they differ, so `p` and the one of the language
        const index = typedPeriod === 'a' || typedPeriod === 'p'
          ? Number(typedPeriod === 'p')
          : names.findIndex((name, at) => [...name].some((letter, position) => letter === typedPeriod && names[1 - at]![position] !== letter))
        if (index >= 0)
          set('dayPeriod', index)
      }
      // `1/` is January. After two digits it has gone on already.
      else if (typed.value && !/\p{L}/u.test(char)) {
        go(active.value + 1)
      }
    }
  }
  /** Text of a whole date. Returns whether it was one. */
  function paste(data: string): boolean {
    const read = options.canChange()
      ? readText(data, options.format())
      : undefined
    if (!read)
      return false
    typed.value = ''
    put(read)
    if (active.value !== NONE)
      active.value = sections.value.length - 1
    return true
  }
  function erase(isBack: boolean): void {
    if (!options.canChange())
      return
    if (active.value === ALL)
      return clear()
    const current = section.value
    if (!current)
      return
    if (isBack && !typed.value && values.value[current.type] === undefined)
      return go(active.value - 1)
    typed.value = ''
    set(current.type, undefined)
  }
  function step(by: number): void {
    const current = section.value
    if (!current || !options.canChange())
      return
    finish()
    const { type } = current
    const value = values.value[type]
    if (value === undefined)
      return set(type, options.now()[type] ?? boundsOf(type)[0])
    const [min, max] = boundsOf(type)
    if (type === 'dayPeriod')
      return set(type, 1 - value)
    if (type === 'year')
      return set(type, Math.min(max, Math.max(min, value + by)))
    if (type === 'hour' && options.format().hour12)
      return set(type, (value % 12 + by + 12) % 12 + Math.floor(value / 12) * 12)
    const unit = type === 'minute'
      ? options.minuteStep()
      : 1
    const count = Math.ceil((max - min + 1) / unit)
    // From 14:32 with steps of five to 14:35.
    const from = by > 0
      ? Math.floor((value - min) / unit)
      : Math.ceil((value - min) / unit)
    set(type, min + ((from + by) % count + count) % count * unit)
  }

  /* ── Events ── */

  function onBeforeinput(event: InputEvent): void {
    const { inputType, data } = event
    if (inputType === 'insertLineBreak' || event.isComposing)
      return
    if (inputType === 'insertText') {
      event.preventDefault()
      type(data ?? '')
    }
    else if (inputType.startsWith('delete')) {
      event.preventDefault()
      erase(inputType === 'deleteContentBackward')
    }
    else if (inputType.startsWith('insertFrom')) {
      event.preventDefault()
      paste(data ?? event.dataTransfer?.getData('text/plain') ?? '')
    }
    // Back to a text that is not there any more
    else if (inputType.startsWith('history')) {
      event.preventDefault()
    }
  }
  /** What could not be prevented: a keyboard on a phone that composes, and what the browser fills in. */
  function onInput(event: Event): void {
    const el = input.value!
    if (el.value === shown)
      return
    const place = active.value === ALL
      ? { from: 0, to: shown.length }
      : places.value[active.value] ?? { from: shown.length, to: shown.length }
    const inserted = el.value.startsWith(shown.slice(0, place.from)) && el.value.endsWith(shown.slice(place.to))
      ? el.value.slice(place.from, el.value.length - (shown.length - place.to))
      : undefined
    const isTyped = (event as InputEvent).inputType?.startsWith('insertCompositionText') || inserted?.length === 1
    if (!isTyped && el.value === '') {
      clear()
    }
    else if (isTyped || !paste(el.value)) {
      inserted
        ? type(inserted.slice(-1))
        : erase(false)
    }
    nextTick(sync)
  }

  let isPressed = false
  function onPointerdown(): void {
    isPressed = true
  }
  function onFocus(): void {
    // A press says where, a little later.
    if (!isPressed && active.value === NONE)
      active.value = 0
  }
  function onClick(): void {
    isPressed = false
    const el = input.value!
    const { selectionStart, selectionEnd } = el
    finish()
    if (isEmpty.value)
      active.value = 0
    else if (selectionStart === 0 && selectionEnd === el.value.length && selectionEnd > 0)
      active.value = ALL
    else
      active.value = Math.max(0, places.value.findLastIndex(({ from }) => from <= (selectionStart ?? 0)))
    nextTick(sync)
  }
  function onBlur(): void {
    isPressed = false
    // Another window
    if (document.activeElement === input.value)
      return
    finish()
    active.value = NONE
  }
  function onKeydown(event: KeyboardEvent): void {
    const { key } = event
    if (event.isComposing)
      return
    if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'a') {
      event.preventDefault()
      finish()
      active.value = ALL
      return
    }
    if (event.ctrlKey || event.metaKey || event.altKey)
      return
    const last = sections.value.length - 1
    const action = {
      ArrowLeft: () => go(active.value === ALL
        ? 0
        : active.value - 1),
      ArrowRight: () => go(active.value === ALL
        ? last
        : active.value + 1),
      Home: () => go(0),
      End: () => go(last),
      ArrowUp: () => step(1),
      ArrowDown: () => step(-1),
      PageUp: () => step(5),
      PageDown: () => step(-5),
      // Their `beforeinput` is missing where nothing is selected.
      Backspace: () => erase(true),
      Delete: () => erase(false),
    }[key]
    if (action) {
      event.preventDefault()
      action()
    }
    else if (key === 'Enter') {
      finish()
      // So that `required` finds nothing where there is nothing.
      if (isEmpty.value) {
        input.value!.value = ''
        setTimeout(sync)
      }
    }
  }

  /** Typed or filled in before this code ran. */
  let early: string | undefined
  function attach(value: unknown): void {
    const el = value as HTMLInputElement | null
    if (el && el !== input.value && el.value !== el.defaultValue)
      early = el.value
    input.value = el ?? undefined
  }
  onMounted(() => {
    const el = input.value!
    if (early)
      paste(early)
    // It has focus already.
    if (document.activeElement === el)
      active.value = 0
    sync()
  })

  return {
    input,
    attach,
    values,
    text,
    isEmpty,
    isFull,
    section,
    finish,
    clear,
    sync,
    enter(from) {
      active.value = from === 'start'
        ? 0
        : sections.value.length - 1
      input.value?.focus()
    },
    bind: {
      onBeforeinput,
      onInput,
      onPointerdown,
      onFocus,
      onClick,
      onBlur,
      onKeydown,
    },
  }
}
