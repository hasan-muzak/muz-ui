<script setup lang="ts" generic="T extends CalendarValue = string | null">
import type { CalendarDate } from '@internationalized/date'
import type { DateRange, DateUnit } from '../../utils/date'
import type { ButtonSlots } from '../button/button'
import type { CalendarDay, CalendarFooter, CalendarProps, CalendarShortcut, CalendarValue, PickerFooterSlots } from './calendar'
import { computed, nextTick, shallowRef, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import PickerFooter from '../../internal/PickerFooter.vue'
import { useToday } from '../../internal/useToday'
import { countBetween, countText, firstDayFor, formatDate, formatDay, isBefore, readDate, startOfWeek, weekNumberOf, writeDate } from '../../utils/date'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import { calendarMaterial } from './calendar.material'
import { calendarNormal } from './calendar.normal'

const _props = withDefaults(defineProps<CalendarProps>(), {
  selection: 'single',
  unit: 'day',
  months: 1,
  weekdays: 'short',
  color: 'primary',
  size: 'md',
  previousLabel: 'Previous',
  nextLabel: 'Next',
  summary: undefined,
  cancelLabel: 'Cancel',
  applyLabel: 'Apply',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Something was chosen, also when it was already. Of a range, once both ends are. */
  select: [value: T]
  /** The cancel button was pressed, and the value is what is chosen again. */
  cancel: []
}>()
defineSlots<{
  /** Content of a day. Receives `date`, `label`, `selected`, `today` and `disabled`. */
  day?: (props: CalendarDay) => unknown
  /** Everything below the days. Receives `value`, `count`, `text`, `changed`, `apply`, `cancel` and `clear`. */
  footer?: (props: CalendarFooter<T>) => unknown
  /** Replaces the text of `summary`. Receives the same. */
  summary?: (props: CalendarFooter<T>) => unknown
  /** Replaces the buttons of `confirm`. Receives the same. */
  actions?: (props: CalendarFooter<T>) => unknown
}>()
/** `2026-12-05`, a list with `selection="multiple"`, or first and last with `selection="range"`. `null` when nothing is chosen. */
const model = defineModel<T>()
/** The month that is shown, as `2026-12`. The first one, when there are more. */
const month = defineModel<string>('month')

const props = useDefaults(_props, 'MCalendar')
const context = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const locale = computed(() => props.locale ?? context.locale.value)
const today = useToday(() => props.today)
const unit = computed(() => props.unit ?? 'day')

/* ── What is chosen ── */

/** With `confirm`, until it is applied. */
const draft = shallowRef<T>()
const hasDraft = shallowRef(false)
const current = computed(() => (hasDraft.value
  ? draft.value
  : model.value) as CalendarValue | undefined)
/** Of a range, while the second end is missing. */
const anchor = shallowRef<string>()
const chosen = computed<string[]>(() => {
  if (anchor.value)
    return [anchor.value]
  const value = current.value
  return (Array.isArray(value)
    ? value
    : [value]).filter(entry => !!readDate(entry)) as string[]
})
/** Compared as far as the unit goes: a model can have a time as well. */
const keys = computed(() => new Set(chosen.value.map(date => writeDate(readDate(date)!, unit.value))))
const range = computed<DateRange | undefined>(() => {
  if (props.selection !== 'range' || keys.value.size === 0 || anchor.value)
    return undefined
  const [start, end = start] = [...keys.value]
  return [start!, end!]
})

/* ── What is shown ── */

/** Its first day. */
const shown = shallowRef<CalendarDate>()
const view = shallowRef<DateUnit>(unit.value)
watch(unit, (value) => {
  view.value = value
})
/** The one that Tab goes to, and the arrow keys move. */
const cursor = shallowRef<CalendarDate>()

/** Under the pointer, or where the keys have gone. */
const pointed = shallowRef<string>()

function show(date: CalendarDate): void {
  shown.value = date.set({ day: 1 })
  const text = writeDate(date, 'month')
  if (month.value !== text)
    month.value = text
}
/** The nearest date there is. */
function clamp(date: CalendarDate): CalendarDate {
  const [min, max] = [
    readDate(props.min),
    readDate(props.max),
  ]
  if (min && date.compare(min) < 0)
    return min
  return max && date.compare(max) > 0
    ? max
    : date
}

// Neither the model nor the month says where to start: from today, which comes later.
const start = computed(() => readDate(month.value) ?? readDate(chosen.value[0]) ?? (today.value
  ? clamp(readDate(today.value)!)
  : undefined))
shown.value = start.value?.set({ day: 1 })
watch(today, () => {
  shown.value ??= start.value?.set({ day: 1 })
}, { flush: 'sync' })
watch(month, (text) => {
  const date = readDate(text)
  if (date && (!shown.value || writeDate(shown.value, 'month') !== writeDate(date, 'month')))
    shown.value = date.set({ day: 1 })
})

const columns = computed(() => ({ day: 7, month: 3, year: 4 }[view.value]))
const firstDay = computed(() => props.firstDay ?? firstDayFor(locale.value))
const YEARS = 24
const count = computed(() => view.value === 'day'
  ? Math.max(1, Math.round(props.months ?? 1))
  : 1)

interface Cell {
  date: CalendarDate
  /** As the model has it, when the unit is this one. */
  key: string
  label: string
  name: string
  isOutside: boolean
}
interface Panel {
  start?: CalendarDate
  rows: (Cell | undefined)[][]
}
function rowsOf(cells: (Cell | undefined)[], size: number): (Cell | undefined)[][] {
  return Array.from({
    length: Math.ceil(cells.length / size),
  }, (_, index) => cells.slice(index * size, (index + 1) * size))
}
const yearsStart = computed(() => shown.value && Math.floor(shown.value.year / YEARS) * YEARS)
const panels = computed<Panel[]>(() => Array.from({ length: count.value }, (_, offset) => {
  const first = shown.value?.add({ months: offset })
  if (!first) {
    return {
      rows: rowsOf(Array.from<undefined>({ length: 42 }), 7),
    }
  }
  if (view.value === 'month') {
    return {
      start: first,
      rows: rowsOf(Array.from({ length: 12 }, (_, index) => {
        const date = first.set({ month: index + 1 })
        return {
          date,
          key: writeDate(date, 'month'),
          label: formatDay(date, locale.value, { month: 'short' }),
          name: formatDay(date, locale.value, { month: 'long', year: 'numeric' }),
          isOutside: false,
        }
      }), 3),
    }
  }
  if (view.value === 'year') {
    return {
      start: first,
      rows: rowsOf(Array.from({ length: YEARS }, (_, index) => {
        const date = first.set({ year: yearsStart.value! + index, month: 1 })
        const label = formatDay(date, locale.value, { year: 'numeric' })
        return {
          date,
          key: writeDate(date, 'year'),
          label,
          name: label,
          isOutside: false,
        }
      }), 4),
    }
  }
  const from = startOfWeek(first, firstDay.value)
  return {
    start: first,
    rows: rowsOf(Array.from({ length: 42 }, (_, index) => {
      const date = from.add({ days: index })
      const isOutside = date.month !== first.month
      if (isOutside && !props.outsideDays)
        return undefined
      return {
        date,
        key: date.toString(),
        label: new Intl.NumberFormat(locale.value).format(date.day),
        name: formatDay(date, locale.value, { dateStyle: 'full' }),
        isOutside,
      }
    }), 7),
  }
}))
function isShown(date: CalendarDate): boolean {
  return panels.value.some(panel => panel.start && view.value === 'day' && writeDate(panel.start, 'month') === writeDate(date, 'month'))
}
watch(() => chosen.value[0], (text) => {
  const date = readDate(text)
  // Chosen from outside. A press in the second month does not move it to the first place.
  if (date && !isShown(date))
    show(date)
})
const weekdays = computed(() => {
  const sunday = readDate('2026-01-04')!
  const dates = Array.from({ length: 7 }, (_, index) => sunday.add({ days: firstDay.value + index }))
  const names = (weekday: 'short' | 'narrow' | 'long'): string[] => dates.map(date => formatDay(date, locale.value, { weekday }))
  const short = names('short')
  // The short names of some languages are whole words.
  const labels = props.weekdays === 'narrow' || short.some(name => name.length > 4)
    ? names('narrow')
    : short
  const long = names('long')
  return labels.map((label, index) => ({ label, name: long[index]! }))
})
/** `December 2026` in the order of the language, as what opens the list of months and what opens that of years. */
function titleOf(panel: Panel): { text: string, opens?: DateUnit }[] {
  if (!panel.start) {
    return [
      { text: '\u00A0' },
    ]
  }
  if (view.value === 'year') {
    const from = yearsStart.value!
    return [
      {
        text: `${formatDay(panel.start.set({ year: from }), locale.value, { year: 'numeric' })} – ${formatDay(panel.start.set({ year: from + YEARS - 1 }), locale.value, { year: 'numeric' })}`,
        opens: unit.value === 'year'
          ? undefined
          : unit.value,
      },
    ]
  }
  if (view.value === 'month') {
    return [
      {
        text: formatDay(panel.start, locale.value, { year: 'numeric' }),
        opens: 'year',
      },
    ]
  }
  const title: { text: string, opens?: DateUnit }[] = []
  const parts = new Intl.DateTimeFormat(locale.value, {
    calendar: 'gregory',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(panel.start.toDate('UTC'))
  for (const { type, value } of parts) {
    if (type === 'month' || type === 'year')
      title.push({ text: value, opens: type })
    // `2026年`
    else if (title.length && value.trim())
      title.at(-1)!.text += value.trimEnd()
  }
  return title
}

/* ── What can be chosen ── */

const isOff = (key: string): boolean => (!!props.min && isBefore(key, props.min)) || (!!props.max && isBefore(props.max, key))
function isDisabled(cell: Cell): boolean {
  if (props.disabled || isOff(cell.key))
    return true
  if (view.value !== unit.value)
    return false
  return isTaken(cell.key) || isTooFar(cell)
}
const taken = computed(() => new Set(Array.isArray(props.disabledDates)
  ? props.disabledDates
  : []))
function isTaken(key: string): boolean {
  return typeof props.disabledDates === 'function'
    ? props.disabledDates(key)
    : taken.value.has(key)
}
const lengthOf = {
  day: { days: 1 },
  month: { months: 1 },
  year: { years: 1 },
} as const
/** How far the second end can go from the first one, over nothing that is taken. */
const reach = computed<DateRange | undefined>(() => {
  const from = readDate(anchor.value)
  if (!from || props.gaps || !props.disabledDates)
    return undefined
  const go = (direction: 1 | -1): string => {
    let date = from
    // Further than a year nobody has looked.
    for (let i = 0; i < 400; i++) {
      const next = direction === 1
        ? date.add(lengthOf[unit.value])
        : date.subtract(lengthOf[unit.value])
      if (isTaken(writeDate(next, unit.value)))
        break
      date = next
    }
    return writeDate(date, unit.value)
  }
  return [
    go(-1),
    go(1),
  ]
})
function isTooFar({ date, key }: Cell): boolean {
  const from = readDate(anchor.value)
  if (!from || key === anchor.value)
    return false
  if (reach.value && (key < reach.value[0] || key > reach.value[1]))
    return true
  if (unit.value !== 'day')
    return false
  const days = Math.abs(date.compare(from)) + 1
  return days < (props.minDays ?? 1) || days > (props.maxDays ?? Infinity)
}

function update(value: CalendarValue): void {
  if (props.confirm) {
    draft.value = value as T
    hasDraft.value = JSON.stringify(value ?? null) !== JSON.stringify(model.value ?? null)
    return
  }
  model.value = value as T
  nextTick(() => emit('select', model.value as T))
}
function choose(cell: Cell): void {
  cursor.value = cell.date
  if (isDisabled(cell) || props.readonly)
    return
  if (view.value !== unit.value) {
    show(clamp(cell.date.set({
      month: view.value === 'year'
        ? shown.value!.month
        : cell.date.month,
    })))
    view.value = view.value === 'year' && unit.value !== 'year'
      ? 'month'
      : 'day'
    if (unit.value !== 'day')
      view.value = unit.value
    cursor.value = undefined
    focus()
    return
  }
  const { key } = cell
  if (props.selection === 'multiple') {
    const others = chosen.value.filter(date => date.slice(0, key.length) !== key)
    update(others.length < chosen.value.length
      ? others
      : [...others, key].sort())
  }
  else if (props.selection !== 'range') {
    update(key)
  }
  else if (!anchor.value) {
    anchor.value = key
    pointed.value = undefined
  }
  // Once more, where one is not enough.
  else if (key === anchor.value && (props.minDays ?? 1) > 1) {
    cancel()
  }
  else {
    const value = [anchor.value, key].sort() as DateRange
    anchor.value = undefined
    update(value)
  }
}
function cancel(): void {
  anchor.value = undefined
}
// Chosen from outside in the meantime.
watch(model, forget)
function forget(): void {
  hasDraft.value = false
  cancel()
}
function apply(): void {
  if (hasDraft.value)
    model.value = draft.value as T
  forget()
  nextTick(() => emit('select', model.value as T))
}
/** What a press here would choose. */
const preview = computed<DateRange | undefined>(() => anchor.value && pointed.value && pointed.value !== anchor.value && view.value === unit.value
  ? [anchor.value, pointed.value].sort() as DateRange
  : undefined)
const footer = computed<CalendarFooter<T>>(() => {
  const between = preview.value ?? range.value
  const count = between
    ? countBetween(between, unit.value)
    : keys.value.size
  return {
    value: (current.value ?? null) as T,
    count,
    text: props.selection === 'single'
      ? formatDate(chosen.value[0], locale.value, {
          day: { dateStyle: 'medium' } as const,
          month: { month: 'long', year: 'numeric' } as const,
          year: { year: 'numeric' } as const,
        }[unit.value])
      : count
        ? countText(count, unit.value, locale.value)
        : '',
    changed: hasDraft.value,
    apply,
    cancel() {
      forget()
      emit('cancel')
    },
    clear() {
      cancel()
      update(props.selection === 'multiple'
        ? []
        : null)
    },
  }
})
/** What a form gets: the value, and not what may still become it. */
const submitted = computed(() => [model.value as CalendarValue | undefined].flat().filter(date => !!readDate(date)) as string[])
const hasSummary = computed(() => props.summary ?? !!props.confirm)

function press(shortcut: CalendarShortcut): void {
  const value = typeof shortcut.value === 'function'
    ? shortcut.value()
    : shortcut.value
  cancel()
  const date = readDate(Array.isArray(value)
    ? value[0]
    : value)
  if (date && !isShown(date))
    show(date)
  view.value = unit.value
  update(value)
}

/* ── Going somewhere ── */

function pageBy(direction: 1 | -1, years = false): { months: number } {
  return { months: direction * (years || view.value === 'month'
    ? 12
    : view.value === 'year'
      ? YEARS * 12
      : 1) }
}
function canPage(direction: 1 | -1): boolean {
  if (!shown.value || props.disabled)
    return false
  const next = shown.value.add(pageBy(direction))
  const first = view.value === 'year'
    ? String(Math.floor(next.year / YEARS) * YEARS)
    : writeDate(next, view.value === 'month'
        ? 'year'
        : 'month')
  if (direction === -1) {
    const last = view.value === 'year'
      ? String(Number(first) + YEARS - 1)
      : first
    return !props.min || !isBefore(last, props.min)
  }
  const last = view.value === 'day'
    ? writeDate(next.add({ months: count.value - 1 }), 'month')
    : first
  return !props.max || !isBefore(props.max, last)
}
function page(direction: 1 | -1): void {
  if (!canPage(direction))
    return
  show(shown.value!.add(pageBy(direction)))
  cursor.value = undefined
}
function open(next: DateUnit, panel: Panel): void {
  const isBack = view.value === next
  if (panel.start)
    show(panel.start)
  view.value = isBack
    ? unit.value
    : next
  cursor.value = undefined
}

const root = useTemplateRef<HTMLElement>('root')
/** In each view one of them is a stop for Tab. */
const stop = computed(() => {
  const cells = panels.value.flatMap(panel => panel.rows.flat()).filter(cell => cell !== undefined)
  const at = (key: string | undefined): Cell | undefined => key === undefined
    ? undefined
    : cells.find(cell => !cell.isOutside && (key.startsWith(cell.key) || cell.key === key))
  return (at(cursor.value?.toString())
    ?? at(chosen.value[0])
    ?? at(view.value === unit.value
      ? today.value
      : shown.value?.toString())
    ?? cells.find(cell => !cell.isOutside && !isOff(cell.key))
    ?? cells[0])?.key
})
/** To the date that is chosen, or today. */
function focus(): void {
  nextTick(() => root.value?.querySelector<HTMLElement>('[data-mz-day][tabindex="0"]')?.focus())
}
function onKeydown(event: KeyboardEvent, cell: Cell): void {
  if (event.ctrlKey || event.metaKey || event.altKey)
    return
  if (event.key === 'Escape' && anchor.value) {
    // The popover around it stays for now.
    event.stopPropagation()
    event.preventDefault()
    return cancel()
  }
  const isRtl = getComputedStyle(root.value!).direction === 'rtl'
  const step = lengthOf[view.value]
  const by = (amount: number): CalendarDate => {
    const [name] = Object.keys(step)
    return cell.date.add({ [name!]: amount })
  }
  const row = view.value === 'day'
    ? (new Date(cell.key).getUTCDay() - firstDay.value + 7) % 7
    : view.value === 'month'
      ? (cell.date.month - 1) % 3
      : (cell.date.year - yearsStart.value!) % 4
  const moves: Record<string, () => CalendarDate> = {
    ArrowLeft: () => by(isRtl
      ? 1
      : -1),
    ArrowRight: () => by(isRtl
      ? -1
      : 1),
    ArrowUp: () => by(-columns.value),
    ArrowDown: () => by(columns.value),
    Home: () => by(-row),
    End: () => by(columns.value - 1 - row),
    PageUp: () => cell.date.add(pageBy(-1, event.shiftKey)),
    PageDown: () => cell.date.add(pageBy(1, event.shiftKey)),
  }
  const next = moves[event.key]?.()
  if (!next)
    return
  event.preventDefault()
  cursor.value = clamp(next)
  pointed.value = writeDate(cursor.value, view.value)
  const isHere = panels.value.some(panel => panel.rows.flat().some(other => other && !other.isOutside && other.key === pointed.value))
  if (!isHere) {
    // Forward, it comes into the last place.
    show(view.value === 'day' && cursor.value.compare(shown.value!) > 0
      ? cursor.value.subtract({ months: count.value - 1 })
      : cursor.value)
  }
  focus()
}

/* ── What it looks like ── */

function stateOf(cell: Cell): Record<string, unknown> {
  if (view.value !== unit.value || cell.isOutside)
    return {}
  const place = ([first, last]: DateRange): string | undefined => first === last || cell.key < first || cell.key > last
    ? undefined
    : cell.key === first
      ? 'start'
      : cell.key === last
        ? 'end'
        : 'middle'
  const ahead = preview.value && place(preview.value)
  return {
    'data-range': range.value && place(range.value),
    // The chosen one covers its half of the line. Going back, that is the last one.
    'data-preview': ahead && (cell.key === anchor.value
      ? ahead === 'end'
        ? 'last'
        : 'start'
      : ahead === 'start'
        ? 'first'
        : ahead),
  }
}
function isChosen(cell: Cell): boolean {
  return view.value === unit.value
    ? keys.value.has(cell.key)
    : chosen.value[0]?.startsWith(cell.key) ?? false
}
const isToday = (cell: Cell): boolean => !!today.value?.startsWith(cell.key)
const isInRange = (cell: Cell): boolean => isChosen(cell) || (!!range.value && view.value === unit.value && cell.key >= range.value[0] && cell.key <= range.value[1])

const recipe = useThemeRecipe({ material: calendarMaterial, normal: calendarNormal })
const ui = computed(() => recipe.value({
  size: props.size,
  view: view.value,
  weekNumbers: !!props.weekNumbers,
  disabled: !!props.disabled,
}))
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])
// The parts of the buttons and the footer inside. The buttons' roots are this one's `shortcut` and `nav`, given as their class.
const shortcutUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'shortcut'),
  root: undefined,
}))
const navUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'nav'),
  root: undefined,
}))
const confirmUi = computed(() => forwardUi<PickerFooterSlots>(props.ui, 'confirm'))

defineExpose({
  /** Moves focus to the date that is chosen, or today. */
  focus,
  /** Forgets the first end of a range that has no second one yet. */
  cancel,
  /** Takes the first end of a range as chosen, so that the next press is the second one. */
  begin(date: string) {
    const day = readDate(date)
    if (props.selection !== 'range' || !day)
      return
    anchor.value = writeDate(day, unit.value)
    pointed.value = undefined
  },
})
</script>

<template>
  <div
    ref="root"
    role="group"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], surfaceClass(props), props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    :aria-disabled="props.disabled ? 'true' : undefined"
    @pointerleave="pointed = undefined"
  >
    <div v-if="props.shortcuts?.length" :class="ui.shortcuts({ class: props.ui?.shortcuts })">
      <MButton
        v-for="shortcut in props.shortcuts"
        :key="shortcut.label"
        size="xs"
        variant="text"
        :color="props.color"
        :disabled="props.disabled || props.readonly"
        :class="ui.shortcut({ class: props.ui?.shortcut })"
        :ui="shortcutUi"
        @click="press(shortcut)"
      >
        {{ shortcut.label }}
      </MButton>
    </div>

    <div :class="ui.main({ class: props.ui?.main })">
      <div :class="ui.months({ class: props.ui?.months })">
        <div v-for="(panel, index) in panels" :key="index" :class="ui.month({ class: props.ui?.month })">
          <div :class="ui.header({ class: props.ui?.header })">
            <MButton
              v-if="index === 0"
              size="xs"
              variant="text"
              color="secondary"
              icon="chevron_left"
              :aria-label="props.previousLabel"
              :disabled="!canPage(-1)"
              :class="ui.nav({ class: ['rtl:-scale-x-100', props.ui?.nav] })"
              :ui="navUi"
              @click="page(-1)"
            />
            <div :class="ui.titles({ class: props.ui?.titles })" aria-live="polite">
              <template v-for="part in titleOf(panel)" :key="part.text">
                <button v-if="part.opens" type="button" :disabled="props.disabled" :class="ui.title({ class: props.ui?.title })" @click="open(part.opens, panel)">
                  {{ part.text }}
                </button>
                <span v-else :class="ui.titleText({ class: props.ui?.titleText })">{{ part.text }}</span>
              </template>
            </div>
            <MButton
              v-if="index === 0 || index === panels.length - 1"
              size="xs"
              variant="text"
              color="secondary"
              icon="chevron_right"
              :aria-label="props.nextLabel"
              :disabled="!canPage(1)"
              :class="ui.nav({ class: ['rtl:-scale-x-100', index < panels.length - 1 && 'sm:hidden', props.ui?.nav] })"
              :ui="navUi"
              @click="page(1)"
            />
          </div>

          <div :class="ui.body({ class: props.ui?.body })">
            <table :key="panel.rows.flat().find(cell => cell)?.key" role="grid" :aria-label="titleOf(panel).map(part => part.text).join(' ')" :aria-multiselectable="props.selection === 'single' ? undefined : 'true'" :class="ui.grid({ class: props.ui?.grid })">
              <thead v-if="view === 'day'">
                <tr>
                  <td v-if="props.weekNumbers" />
                  <th v-for="weekday in weekdays" :key="weekday.name" scope="col" :abbr="weekday.name" :class="ui.weekday({ class: props.ui?.weekday })">
                    {{ weekday.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, rowIndex) in panel.rows" :key="rowIndex">
                  <th v-if="props.weekNumbers && view === 'day'" scope="row" :class="ui.weekNumber({ class: props.ui?.weekNumber })">
                    {{ row.find(cell => cell) ? weekNumberOf(row.find(cell => cell)!.date) : '' }}
                  </th>
                  <td v-for="(cell, column) in row" :key="column" role="gridcell" :class="ui.cell({ class: props.ui?.cell })" v-bind="cell ? stateOf(cell) : undefined" :aria-selected="cell ? isInRange(cell) : undefined">
                    <button
                      v-if="cell"
                      type="button"
                      data-mz-day
                      :tabindex="cell.key === stop && !cell.isOutside ? 0 : -1"
                      :class="ui.day({ class: [radius, props.ui?.day] })"
                      :aria-label="cell.name"
                      :aria-current="isToday(cell) ? 'date' : undefined"
                      :aria-disabled="isDisabled(cell) ? 'true' : undefined"
                      :data-date="cell.key"
                      :data-selected="isChosen(cell) && !cell.isOutside ? '' : undefined"
                      :data-today="isToday(cell) && !cell.isOutside ? '' : undefined"
                      :data-outside="cell.isOutside ? '' : undefined"
                      :data-readonly="props.readonly && view === unit ? '' : undefined"
                      @click="choose(cell)"
                      @keydown="onKeydown($event, cell)"
                      @pointerenter="pointed = cell.key"
                    >
                      <slot v-if="view === 'day'" name="day" :date="cell.key" :label="cell.label" :selected="isChosen(cell)" :today="isToday(cell)" :disabled="isDisabled(cell)">
                        {{ cell.label }}
                      </slot>
                      <template v-else>
                        {{ cell.label }}
                      </template>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div v-if="$slots.footer || $slots.summary || $slots.actions || hasSummary || props.confirm" :class="ui.footer({ class: props.ui?.footer })">
        <slot name="footer" v-bind="footer">
          <PickerFooter
            :summary="hasSummary ? footer.text : ''"
            :confirm="props.confirm"
            :can-apply="footer.changed && !anchor && !props.disabled && !props.readonly"
            :cancel-label="props.cancelLabel"
            :apply-label="props.applyLabel"
            :ui="confirmUi"
            @apply="footer.apply"
            @cancel="footer.cancel"
          >
            <template v-if="$slots.summary" #summary>
              <slot name="summary" v-bind="footer" />
            </template>
            <template v-if="$slots.actions" #actions>
              <slot name="actions" v-bind="footer" />
            </template>
          </PickerFooter>
        </slot>
      </div>
    </div>

    <template v-if="props.name">
      <input v-for="date in submitted" :key="date" type="hidden" :name="props.name" :value="date" :disabled="props.disabled">
    </template>
  </div>
</template>
