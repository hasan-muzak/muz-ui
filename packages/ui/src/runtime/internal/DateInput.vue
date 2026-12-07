<script setup lang="ts">
import type { FunctionalComponent, VNodeChild } from 'vue'
import type { ButtonSlots } from '../components/button/button'
import type { CalendarDay, CalendarOptions, CalendarSlots, PickerFooterSlots } from '../components/calendar/calendar'
import type { ClockSlots } from '../components/clock/clock'
import type { DateFooter, DateInputProps, DateMessages, DateTimeOptions, RangeInputProps } from '../components/date-field/date-field'
import type { PopoverSlots } from '../components/popover/popover'
import type { DateRange } from '../utils/date'
import type { DateInput } from './useDateInput'
import { getLocalTimeZone } from '@internationalized/date'
import { computed, mergeProps, nextTick, onMounted, shallowRef, useAttrs, useId, useTemplateRef, watch } from 'vue'
import MButton from '../components/button/Button.vue'
import MCalendar from '../components/calendar/Calendar.vue'
import MClock from '../components/clock/Clock.vue'
import { dateFieldMaterial } from '../components/date-field/date-field.material'
import { dateFieldNormal } from '../components/date-field/date-field.normal'
import MIcon from '../components/icon/Icon.vue'
import MPopover from '../components/popover/Popover.vue'
import MRipple from '../components/ripple/Ripple.vue'
import { useMotionSetting } from '../composables/useMotionSetting'
import { useMuzContext } from '../composables/useMuz'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { addToDate, countBetween, countText, durationText, formatDate, formatTime, isBefore, todayDate } from '../utils/date'
import { createDateFormat, dateOf, isDayMissing, showSection, timeOf, toMoment, toWall, valuesOf, zoneName } from '../utils/date-format'
import { unitName } from '../utils/time'
import { forwardUi, mergeUi } from '../utils/ui'
import Field from './Field.vue'
import { onFormReset } from './formReset'
import PickerFooter from './PickerFooter.vue'
import { useDateInput } from './useDateInput'
import { useToday } from './useToday'

/**
 * Date and time fields, with one end or two: text inputs that can be typed in, and a
 * panel with a calendar and a clock. Not exported.
 *
 * The sections of the inputs are what is true here. The model is read from them, and
 * is `null` while something is missing. In between, everything is text without a time
 * zone: what the clocks on the wall show.
 */
defineOptions({ inheritAttrs: false })
const { kind, range, settings } = defineProps<{
  kind: 'date' | 'time'
  range?: boolean
  /** The component's props, with the provider's defaults. */
  settings: DateInputProps & RangeInputProps & DateTimeOptions & CalendarOptions & { overnight?: boolean }
}>()
const emit = defineEmits<{
  select: [value: string | DateRange | null]
  clear: []
}>()
defineSlots<{
  label?: () => VNodeChild
  leading?: () => VNodeChild
  trailing?: () => VNodeChild
  description?: () => VNodeChild
  day?: (props: CalendarDay) => VNodeChild
  footer?: (props: DateFooter<any>) => VNodeChild
  summary?: (props: DateFooter<any>) => VNodeChild
  actions?: (props: DateFooter<any>) => VNodeChild
}>()
const model = defineModel<string | DateRange | null>()
const open = defineModel<boolean>('open', { default: false })

const attrs = useAttrs()
const context = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(settings)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)
const locale = computed(() => settings.locale ?? context.locale.value)
const canChange = computed(() => !settings.disabled && !settings.readonly)

/* ── What is in it ── */

const unit = computed(() => settings.unit ?? 'day')
const hasDate = kind === 'date'
const hasTime = computed(() => !hasDate || (!!settings.time && unit.value === 'day'))
const format = computed(() => createDateFormat({
  locale: locale.value,
  hour12: settings.hour12,
  format: settings.format,
  units: [
    ...(hasDate
      ? ({
          day: ['year', 'month', 'day'],
          month: ['year', 'month'],
          year: ['year'],
        } as const)[unit.value]
      : []),
    ...(hasTime.value
      ? ['hour', 'minute'] as const
      : []),
    ...(hasTime.value && settings.seconds
      ? ['second'] as const
      : []),
  ],
}))

const isMounted = shallowRef(false)
onMounted(() => {
  isMounted.value = true
})
/** The visitor's is known once the browser is there. */
const zone = computed(() => !hasDate || !hasTime.value || !settings.timeZone
  ? undefined
  : settings.timeZone !== 'local'
    ? settings.timeZone
    : isMounted.value
      ? getLocalTimeZone()
      : undefined)
const isWaiting = computed(() => settings.timeZone === 'local' && hasTime.value && hasDate && !zone.value)
const localToday = useToday(() => settings.today)
const today = computed(() => settings.today ?? (localToday.value && zone.value
  ? todayDate(zone.value)
  : localToday.value))

function join(date: string | undefined, time: string | undefined): string | undefined {
  return hasDate
    ? hasTime.value
      ? date && time && `${date}T${time}`
      : date
    : time
}
/** A date and a time, of which one can be missing. */
interface Pick {
  date?: string
  time?: string
}
const wallOf = ({ date, time }: Pick): string | undefined => join(date, time)
function pickOf(end: DateInput): Pick {
  return {
    date: hasDate
      ? dateOf(end.values.value, unit.value)
      : undefined,
    time: hasTime.value
      ? timeOf(end.values.value, format.value, !!settings.seconds)
      : undefined,
  }
}

/** The end with focus, or that had it last. */
const side = shallowRef(0)
const focused = shallowRef(-1)
const hasFocus = computed(() => focused.value >= 0)

function now(): ReturnType<typeof valuesOf> {
  const time = new Date()
  return {
    ...valuesOf(today.value ?? todayDate()),
    hour: time.getHours(),
    minute: 0,
    second: 0,
    dayPeriod: Number(time.getHours() >= 12),
  }
}
const ends: DateInput[] = []
/** Its empty parts show, also when nothing is filled in. */
function isPatternShown(index: number): boolean {
  if (settings.split && range)
    return focused.value === index && !settings.readonly
  return (hasFocus.value && !settings.readonly) || ends.some(end => !end.isEmpty.value)
}
/** What is shown as wrong: nothing while someone is still filling it in for the first time. */
const nativeErrors = shallowRef<(string | undefined)[]>([])

/* ── The model ── */

type Model = string | DateRange | null
const isSame = (a: Model | undefined, b: Model | undefined): boolean => JSON.stringify(a ?? null) === JSON.stringify(b ?? null)
function toModel(walls: (string | undefined)[]): Model {
  const texts = walls.map(wall => wall && (zone.value
    ? toMoment(wall, zone.value)
    : wall))
  if (texts.some(text => !text))
    return null
  if (!range)
    return texts[0]!
  // The wrong way round it is no range.
  return isReversed(walls[0]!, walls[1]!)
    ? null
    : texts as DateRange
}
function isReversed(start: string, end: string): boolean {
  return end < start && !(settings.overnight && !hasDate)
}
function load(): void {
  const texts = range
    ? [model.value?.[0], model.value?.[1]]
    : [model.value as string | undefined]
  ends.forEach((end, index) => {
    const text = isWaiting.value
      ? undefined
      : texts[index]
    end.values.value = valuesOf(text && toWall(text, zone.value))
  })
}
const walls = computed(() => ends.map(end => wallOf(pickOf(end))))
function commit(): void {
  const next = toModel(walls.value)
  if (!isSame(next, model.value)) {
    model.value = next
    nextTick(() => {
      // The app did not take it, or made something else of it.
      if (!isSame(next, model.value))
        load()
    })
  }
  if (nativeErrors.value.some(Boolean))
    nextTick(recheck)
}
for (let index = 0; index < (range ? 2 : 1); index++) {
  ends.push(useDateInput({
    format: () => format.value,
    isShown: () => isPatternShown(index),
    canChange: () => canChange.value,
    minuteStep: () => settings.step ?? 1,
    now,
    onChange: commit,
    onLeave: to => to === 'after'
      ? ends[index + 1]?.enter('start')
      : ends[index - 1]?.enter('end'),
  }))
}
load()
watch(model, (value) => {
  if (!isSame(value, toModel(walls.value)))
    load()
})
watch([zone, hasTime, isWaiting], load)

const initial = range && model.value
  ? [...model.value] as DateRange
  : model.value
onFormReset(() => ends[0]!.input.value, () => {
  model.value = initial ?? null
  load()
  nativeErrors.value = []
})
function clearAll(): void {
  ends.forEach(end => end.clear())
  // While it was incomplete, the model was empty before.
  ends[0]!.input.value?.focus()
  emit('clear')
}

/* ── What is wrong with it ── */

const MESSAGES: Required<DateMessages> = {
  incomplete: kind === 'date'
    ? 'Enter a complete date'
    : 'Enter a complete time',
  invalid: 'This date does not exist',
  min: 'Not before {date}',
  max: 'Not after {date}',
  taken: 'This is not available',
  order: 'The end is before the start',
  minDays: 'At least {count}',
  maxDays: 'At most {count}',
}
function say(name: keyof DateMessages, values: Record<string, string> = {}): string {
  return (settings.messages?.[name] ?? MESSAGES[name]).replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all)
}
/** For people. */
function write(wall: string | undefined): string {
  const time = {
    timeStyle: settings.seconds
      ? 'medium'
      : 'short',
    ...(settings.hour12 !== undefined && { hour12: settings.hour12 }),
  } as const
  if (!hasDate)
    return formatTime(wall, locale.value, time)
  if (unit.value !== 'day') {
    return formatDate(wall, locale.value, {
      year: 'numeric',
      ...(unit.value === 'month' && { month: 'long' }),
    })
  }
  return formatDate(wall, locale.value, {
    dateStyle: 'medium',
    ...(wall?.includes('T') && time),
  })
}
const limits = computed(() => ({
  min: settings.min && toWall(settings.min, zone.value),
  max: settings.max && toWall(settings.max, zone.value),
}))
function isDateTaken(date: string): boolean {
  const { disabledDates } = settings
  return typeof disabledDates === 'function'
    ? disabledDates(date)
    : !!disabledDates?.includes(date)
}
function problemOf(pick: Pick): string | undefined {
  const wall = wallOf(pick)!
  const { min, max } = limits.value
  if (min && isBefore(wall, min)) {
    return say('min', {
      date: write(min),
    })
  }
  if (max && isBefore(max, wall)) {
    return say('max', {
      date: write(max),
    })
  }
  if ((pick.date && isDateTaken(pick.date)) || (pick.time && settings.disabledTimes?.(pick.time, pick.date)))
    return say('taken')
  return undefined
}
function rangeProblemOf(start: Pick, end: Pick): string | undefined {
  if (isReversed(wallOf(start)!, wallOf(end)!))
    return say('order')
  if (!hasDate)
    return undefined
  const days = countBetween([start.date!, end.date!], unit.value)
  if (unit.value === 'day' && days < (settings.minDays ?? 1)) {
    return say('minDays', {
      count: countText(settings.minDays!, 'day', locale.value),
    })
  }
  if (unit.value === 'day' && days > (settings.maxDays ?? Infinity)) {
    return say('maxDays', {
      count: countText(settings.maxDays!, 'day', locale.value),
    })
  }
  if (!settings.disabledDates || settings.gaps)
    return undefined
  if (Array.isArray(settings.disabledDates)) {
    return settings.disabledDates.some(date => date > start.date! && date < end.date!)
      ? say('taken')
      : undefined
  }
  for (let index = 1; index < Math.min(days - 1, 1000); index++) {
    const date = addToDate(start.date!, { [`${unit.value}s`]: index }).slice(0, start.date!.length)
    if (isDateTaken(date))
      return say('taken')
  }
  return undefined
}
const problems = computed<(string | undefined)[]>(() => {
  const own = ends.map((end, index) => {
    if (end.isEmpty.value) {
      // One end without the other
      return range && !ends[1 - index]!.isEmpty.value
        ? say('incomplete')
        : undefined
    }
    if (isDayMissing(end.values.value))
      return say('invalid')
    return end.isFull.value && walls.value[index]
      ? problemOf(pickOf(end))
      : say('incomplete')
  })
  return range && own.every(problem => !problem) && !ends[0]!.isEmpty.value
    ? [
        undefined,
        rangeProblemOf(pickOf(ends[0]!), pickOf(ends[1]!)),
      ]
    : own
})
function validate(): void {
  ends.forEach((end, index) => end.input.value?.setCustomValidity(problems.value[index] ?? ''))
}
/** Once it has complained, the message follows what is filled in. */
function recheck(): void {
  validate()
  nativeErrors.value = ends.map((end, index) => nativeErrors.value[index] && problems.value[index] !== say('incomplete')
    ? end.input.value?.validationMessage || undefined
    : undefined)
}
onMounted(validate)
watch(problems, validate, { flush: 'post' })
function onInvalid(event: Event, index: number): void {
  const el = ends[index]!.input.value!
  event.preventDefault()
  nativeErrors.value = ends.map((end, at) => at === index
    ? el.validationMessage
    : nativeErrors.value[at])
  const first = el.form?.querySelector(':is(input, select, textarea):invalid')
  if (!first || first === el)
    el.focus()
}

/* ── The panel ── */

const isShown = computed({
  get: () => open.value && canChange.value && settings.picker !== false,
  set: (value) => {
    open.value = value
  },
})
const hasConfirm = computed(() => settings.confirm ?? hasTime.value)
const draft = shallowRef<Pick[]>()
const picks = computed<Pick[]>(() => draft.value ?? ends.map(pickOf))
const pickedWalls = computed(() => picks.value.map(wallOf))
const calendar = useTemplateRef<{ focus: () => void, begin: (date: string) => void }>('calendar')
const clocks = useTemplateRef<{ focus: () => void }[]>('clocks')
const isDial = computed(() => settings.clock === 'dial')
/** Columns have room for both ends. A dial is about one of them. */
const clockEnds = computed(() => range && !isDial.value
  ? [0, 1]
  : [side.value])
/** The end is tomorrow. */
const isOvernight = computed(() => !hasDate && !!range && !!settings.overnight && !!picks.value[0]!.time && !!picks.value[1]!.time && picks.value[1]!.time < picks.value[0]!.time)

function choose(next: Pick[]): void {
  if (hasConfirm.value)
    draft.value = next
  else
    take(next)
}
function take(next: Pick[]): void {
  ends.forEach((end, index) => {
    const { date, time } = next[index]!
    end.values.value = {
      ...valuesOf(date),
      ...valuesOf(time),
    }
  })
  commit()
}
const calendarValue = computed(() => {
  const dates = picks.value.map(pick => pick.date)
  if (!range)
    return dates[0] ?? null
  const given = dates.filter(Boolean) as string[]
  return given.length === 2 && given[0]! > given[1]!
    ? null
    : given as unknown as DateRange
})
function onCalendar(value: string | string[] | null): void {
  const dates = [value].flat()
  choose(picks.value.map((pick, index) => ({ ...pick, date: dates[index] ?? undefined })))
}
/** Also when it was the same date. */
function onCalendarSelect(): void {
  if (!hasTime.value && !hasConfirm.value)
    close()
}
function onClock(end: number, time: string | null | undefined): void {
  choose(picks.value.map((pick, index) => index === end
    ? { ...pick, time: time ?? undefined }
    : pick))
}
function close(): void {
  isShown.value = false
  nextTick(() => emit('select', model.value ?? null))
}
/** Times that there are on the chosen day. */
function limitsOf(end: number): object {
  const { date } = picks.value[end]!
  const on = (limit: string | undefined): string | undefined => !hasDate
    ? limit
    : date && limit?.startsWith(`${date}T`)
      ? limit.slice(11)
      : undefined
  return {
    min: on(limits.value.min),
    max: on(limits.value.max),
    disabledTimes: settings.disabledTimes && ((time: string) => settings.disabledTimes!(time, date)),
  }
}

const footer = computed<DateFooter<any>>(() => {
  const texts = pickedWalls.value
  const isFull = texts.every(Boolean)
  const isEmpty = texts.every(text => !text)
  const isRight = isFull && picks.value.every(pick => !problemOf(pick)) && !(range && rangeProblemOf(picks.value[0]!, picks.value[1]!))
  const [start, end] = picks.value
  return {
    value: toModel(texts),
    text: range
      ? isFull && !isReversed(texts[0]!, texts[1]!)
        ? hasDate
          ? countText(countBetween([start!.date!, end!.date!], unit.value), unit.value, locale.value)
          : durationText(start!.time!, end!.time!, locale.value)
        : ''
      : write(texts[0] ?? start!.date),
    changed: !!draft.value && (isRight || isEmpty) && JSON.stringify(texts) !== JSON.stringify(walls.value),
    apply() {
      if (draft.value)
        take(draft.value)
      close()
    },
    cancel() {
      isShown.value = false
    },
    clear: () => choose(ends.map(() => ({}))),
  }
})
/** One time is there to be seen already. */
const hasSummary = computed(() => settings.summary ?? (hasConfirm.value && (hasDate || !!range)))
watch(isShown, (value) => {
  // Not while it fades: what is in it would jump.
  if (value)
    draft.value = undefined
}, { flush: 'sync' })
function onClosed(): void {
  draft.value = undefined
}

/* ── Opening and closing ── */

let goesInside = false
function show(inside: boolean): void {
  if (!canChange.value || settings.picker === false)
    return
  goesInside = inside
  if (isShown.value) {
    if (inside)
      focusPanel()
    return
  }
  ends.forEach(end => end.finish())
  isShown.value = true
}
function focusPanel(): void {
  calendar.value
    ? calendar.value.focus()
    : clocks.value?.[side.value]?.focus() ?? clocks.value?.[0]?.focus()
}
function onOpenFocus(event: Event): void {
  event.preventDefault()
  // The start is there, and the end was pressed.
  const { date } = picks.value[0]!
  if (range && side.value === 1 && date && !hasTime.value)
    calendar.value?.begin(date)
  if (goesInside)
    focusPanel()
}
const fields = useTemplateRef<{ box: HTMLElement | null }[]>('fields')
const boxes = computed(() => fields.value?.map(one => one.box) ?? [])
function onOutside(event: Event): void {
  if (boxes.value.some(box => box?.contains(event.target as Node)))
    event.preventDefault()
}
const opensOnPress = computed(() => settings.openOnPress ?? !!range)
function onBoxClick(event: MouseEvent): void {
  if (opensOnPress.value && !(event.target as Element).closest('a, button'))
    show(false)
}
function onButton(event: MouseEvent, group: number[]): void {
  if (isShown.value) {
    isShown.value = false
    return
  }
  if (!group.includes(side.value))
    side.value = group[0]!
  // Safari does not focus a button that is pressed, and focus has to come back to it.
  ;(event.currentTarget as HTMLElement).focus()
  show(true)
}
function onKeydown(event: KeyboardEvent): void {
  if (event.altKey && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    event.preventDefault()
    event.key === 'ArrowDown'
      ? show(true)
      : isShown.value = false
  }
}
/** No keyboard on a phone that covers the panel. */
function onPointerdown(event: PointerEvent): void {
  const el = event.currentTarget as HTMLInputElement
  el.inputMode = event.pointerType === 'touch' && opensOnPress.value && settings.picker !== false
    ? 'none'
    : 'numeric'
}

let wasInside = false
function onFocusin(index: number): void {
  focused.value = side.value = index
  wasInside = true
}
function onFocusout(event: FocusEvent): void {
  // To the other end, or only to another window
  if (ends.some(end => end.input.value === event.relatedTarget || end.input.value === document.activeElement))
    return
  focused.value = -1
}
/** Both are over: typing, and the panel. Now it can be said what is wrong. */
watch(() => hasFocus.value || isShown.value, (isInside) => {
  if (isInside || !wasInside)
    return
  nativeErrors.value = ends.map((end, index) => problems.value[index] ?? ((nativeErrors.value[index] && end.input.value?.validationMessage) || undefined))
})
function focus(): void {
  ends[0]!.enter('start')
}

/* ── What it looks like ── */

const recipe = useThemeRecipe({ material: dateFieldMaterial, normal: dateFieldNormal })
const ui = computed(() => recipe.value({
  range: !!range && !settings.split,
  // Letters of a word would be the wrong way round.
  linear: !format.value.hour12 || format.value.periods[0].length === 1,
  columns: !isDial.value,
  beside: hasDate,
}))
// The parts of the panel, the calendar, the clocks, the buttons of the ends and the footer. Their roots are this one's.
const panelUi = computed(() => ({
  ...mergeUi<PopoverSlots>({ body: 'p-0' }, forwardUi<PopoverSlots>(settings.ui, 'panel')),
  root: undefined,
}))
const calendarUi = computed(() => ({
  ...forwardUi<CalendarSlots>(settings.ui, 'calendar'),
  root: undefined,
}))
const clockUi = computed(() => ({
  ...forwardUi<ClockSlots>(settings.ui, 'clock'),
  root: undefined,
}))
const endUi = computed(() => ({
  ...forwardUi<ButtonSlots>(settings.ui, 'end'),
  root: undefined,
}))
const confirmUi = computed(() => forwardUi<PickerFooterSlots>(settings.ui, 'confirm'))
interface Box {
  ends: number[]
  id: string
  settings: typeof settings
  error?: string
}
const groups = computed<Box[]>(() => (range && settings.split
  ? [
      [0],
      [1],
    ]
  : [
      ends.map((_, index) => index),
    ]).map((indexes, at, all) => {
  const isSplit = all.length > 1
  const shared = {
    ...settings,
    ui: {
      ...settings.ui,
      input: ui.value.input({ class: settings.ui?.input }),
    },
  }
  return {
    ends: indexes,
    id: at
      ? `${id.value}-end`
      : id.value,
    settings: isSplit
      ? {
          ...shared,
          class: undefined,
          label: at
            ? settings.endLabel
            : settings.startLabel,
          description: at
            ? undefined
            : settings.description,
          error: at
            ? undefined
            : settings.error,
          invalid: settings.invalid || !!settings.error,
        }
      : shared,
    error: (at
      ? undefined
      : settings.error) || indexes.map(index => nativeErrors.value[index]).find(Boolean),
  }
}))
const anchor = computed(() => boxes.value[settings.split
  ? side.value
  : 0] ?? boxes.value[0])
const suffix = computed(() => zone.value && isMounted.value
  ? zoneName(zone.value, locale.value, (range
      ? model.value?.[0]
      : model.value as string | undefined) ?? undefined)
  : undefined)
const hasClear = computed(() => !!settings.clearable && canChange.value && ends.some(end => !end.isEmpty.value))
const CALENDAR = [
  'unit',
  'disabledDates',
  'firstDay',
  'weekdays',
  'weekNumbers',
  'outsideDays',
  'minDays',
  'maxDays',
  'gaps',
  'shortcuts',
  'previousLabel',
  'nextLabel',
  'color',
  'size',
] as const
const calendarProps = computed(() => Object.fromEntries(CALENDAR.map(key => [key, settings[key]]).filter(([, value]) => value !== undefined)))

/** Says which section is meant. */
const spoken = computed(() => {
  for (const end of ends) {
    const section = end.section.value
    if (section && hasFocus.value) {
      const value = end.values.value[section.type]
      return `${unitName(locale.value, section.type)} ${value === undefined
        ? ''
        : section.type === 'month'
          ? formatDate(`2026-${String(value).padStart(2, '0')}`, locale.value, { month: 'long' })
          : showSection(section, value, format.value)}`
    }
  }
  return ''
})
function nameOf(index: number): string | undefined {
  if (!range || settings.split)
    return attrs['aria-label'] as string | undefined
  return [
    attrs['aria-label'] ?? settings.label,
    index
      ? settings.endLabel
      : settings.startLabel,
  ].filter(Boolean).join(', ')
}
const rest = computed(() => ({
  ...attrs,
  'id': undefined,
  'style': undefined,
  'aria-label': undefined,
}))
const submitted = computed(() => [model.value ?? ''].flat())

/** Two fields need something around them, one does not. */
const Single: FunctionalComponent = (_, { slots }) => slots.default?.()
/** Only in the server's markup. Vue writes `value` while hydrating, which would undo what was typed before. */
function server(index: number): Record<string, unknown> {
  return typeof window === 'undefined'
    ? { value: ends[index]!.text.value }
    : {}
}

defineExpose({
  inputs: computed(() => ends.map(end => end.input.value)),
  focus,
})
</script>

<template>
  <component :is="groups.length > 1 ? 'div' : Single" :class="groups.length > 1 ? ui.split({ class: [settings.ui?.split, settings.class] }) : undefined">
    <Field
      v-for="group in groups"
      :id="group.id"
      :key="group.id"
      ref="fields"
      :settings="group.settings"
      :style="attrs.style as string"
      :described-by="attrs['aria-describedby'] as string"
      :error="group.error"
      :suffix="suffix"
      :still="animationDisabled"
      :motion-attr="motionAttr"
      @press="ends[group.ends[0]!]!.enter('start')"
      @open="onBoxClick"
    >
      <template v-if="$slots.label && groups.length === 1" #label>
        <slot name="label" />
      </template>
      <template v-if="$slots.leading" #leading>
        <slot name="leading" />
      </template>
      <template #default="{ control, inputClass }">
        <template v-for="index in group.ends" :key="index">
          <span v-if="index !== group.ends[0]" aria-hidden="true" :class="ui.dash({ class: settings.ui?.dash })">–</span>
          <input
            v-bind="mergeProps({ autocomplete: 'off', autocorrect: 'off', spellcheck: 'false' }, rest, ends[index]!.bind, control, server(index))"
            :id="index === group.ends[0] ? group.id : `${group.id}-end`"
            :ref="ends[index]!.attach"
            type="text"
            dir="ltr"
            inputmode="numeric"
            :name="undefined"
            :placeholder="settings.placeholder === undefined ? format.pattern : index === group.ends[0] ? settings.placeholder : ' '"
            :size="group.ends.length > 1 ? format.pattern.length : undefined"
            :aria-label="nameOf(index)"
            :data-pattern="ends[index]!.isEmpty.value ? '' : undefined"
            :class="inputClass"
            @keydown="onKeydown"
            @pointerdown="onPointerdown"
            @focusin="onFocusin(index)"
            @focusout="onFocusout"
            @invalid="onInvalid($event, index)"
          >
        </template>
      </template>
      <template v-if="hasClear && group === groups.at(-1)" #buttons="{ button, buttonIcon, buttonRipple }">
        <!-- Not a stop for Tab: whoever uses the keys can empty it with them. -->
        <button type="button" tabindex="-1" :aria-label="settings.clearLabel" :class="button" @mousedown.prevent @click="clearAll">
          <MRipple :ui="buttonRipple" />
          <MIcon name="close" :class="buttonIcon" />
        </button>
      </template>
      <template v-if="$slots.trailing || settings.picker !== false" #trailing="{ button, buttonIcon, buttonRipple }">
        <slot name="trailing">
          <MIcon v-if="settings.trailingIcon" :name="settings.trailingIcon" :class="ui.trailingIcon({ class: settings.ui?.trailingIcon })" />
        </slot>
        <button
          v-if="settings.picker !== false"
          type="button"
          :aria-label="settings.pickerLabel"
          aria-haspopup="dialog"
          :aria-expanded="isShown"
          :disabled="!canChange"
          :class="button"
          @click="onButton($event, group.ends)"
        >
          <MRipple v-if="canChange" :ui="buttonRipple" />
          <MIcon :name="hasDate ? 'calendar_month' : 'schedule'" :class="buttonIcon" />
        </button>
      </template>
      <template v-if="$slots.description" #description>
        <slot name="description" />
      </template>
    </Field>
  </component>
  <span class="sr-only" aria-live="polite">{{ spoken }}</span>
  <template v-if="settings.name">
    <input v-for="(value, index) in submitted" :key="index" type="hidden" :name="settings.name" :value="value" :disabled="settings.disabled">
  </template>

  <MPopover
    v-model:open="isShown"
    :anchor="anchor"
    align="start"
    :offset="4"
    size="auto"
    :arrow="false"
    :aria-label="settings.pickerLabel"
    :disable-animation="settings.disableAnimation"
    :class="ui.panel({ class: settings.ui?.panel })"
    :ui="panelUi"
    @open-auto-focus="onOpenFocus"
    @pointer-down-outside="onOutside"
    @focus-outside="onOutside"
    @closed="onClosed"
  >
    <div :class="ui.parts({ class: settings.ui?.parts })">
      <MCalendar
        v-if="hasDate"
        v-bind="calendarProps"
        ref="calendar"
        :model-value="calendarValue"
        :selection="range ? 'range' : 'single'"
        :months="settings.months ?? (range && !hasTime ? 2 : 1)"
        :min="limits.min?.slice(0, 10)"
        :max="limits.max?.slice(0, 10)"
        :today="today"
        :locale="locale"
        :confirm="false"
        :summary="false"
        :bordered="false"
        :class="settings.ui?.calendar"
        :ui="calendarUi"
        @update:model-value="onCalendar($event as string | string[] | null)"
        @select="onCalendarSelect"
      >
        <template v-if="$slots.day" #day="scope">
          <slot name="day" v-bind="scope" />
        </template>
      </MCalendar>
      <div v-if="hasTime" :class="ui.times({ class: settings.ui?.times })">
        <div v-if="range && isDial" role="group" :class="ui.ends({ class: settings.ui?.ends })">
          <MButton
            v-for="index in [0, 1]"
            :key="index"
            size="xs"
            :variant="side === index ? 'tonal' : 'text'"
            :color="settings.color"
            :aria-pressed="side === index"
            :class="ui.end({ class: settings.ui?.end })"
            :ui="endUi"
            @click="side = index"
          >
            {{ index ? settings.endLabel : settings.startLabel }}
          </MButton>
        </div>
        <div :class="ui.clocks({ class: settings.ui?.clocks })">
          <div v-for="index in clockEnds" :key="index" :class="ui.time({ class: settings.ui?.time })">
            <div v-if="clockEnds.length > 1" :id="`${id}-clock-${index}`" :class="ui.heading({ class: settings.ui?.heading })">
              <span :class="ui.headingText({ class: settings.ui?.headingText })">{{ index ? settings.endLabel : settings.startLabel }}</span>
              <span v-if="index && isOvernight" :class="ui.nextDay({ class: settings.ui?.nextDay })">+1</span>
            </div>
            <MClock
              ref="clocks"
              v-bind="limitsOf(index)"
              :aria-labelledby="clockEnds.length > 1 ? `${id}-clock-${index}` : undefined"
              :model-value="picks[index]!.time ?? null"
              :variant="settings.clock"
              :hour12="format.hour12"
              :step="settings.step"
              :seconds="settings.seconds"
              :locale="locale"
              :color="settings.color"
              :size="settings.size"
              :bordered="false"
              :class="ui.clock({ class: settings.ui?.clock })"
              :ui="clockUi"
              @update:model-value="onClock(index, $event)"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-if="$slots.footer || $slots.summary || $slots.actions || hasSummary || hasConfirm" :class="ui.footer({ class: settings.ui?.footer })">
      <slot name="footer" v-bind="footer">
        <PickerFooter
          :summary="hasSummary ? footer.text : ''"
          :confirm="hasConfirm"
          :can-apply="footer.changed"
          :cancel-label="settings.cancelLabel"
          :apply-label="settings.applyLabel"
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
  </MPopover>
</template>
