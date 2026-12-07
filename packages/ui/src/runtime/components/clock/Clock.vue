<script setup lang="ts">
import type { Clock, TimeLimits, TimeUnit } from '../../utils/time'
import type { ClockProps } from './clock'
import { computed, nextTick, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { dayPeriods, isAllowed, isHour12, readTime, unitName, writeTime } from '../../utils/time'
import { TONE_CLASS } from '../../utils/tone'
import { clockMaterial } from './clock.material'
import { clockNormal } from './clock.normal'

const _props = withDefaults(defineProps<ClockProps>(), {
  variant: 'columns',
  // Would otherwise be `false` when absent.
  hour12: undefined,
  color: 'primary',
  size: 'md',
  bordered: undefined,
  disableAnimation: undefined,
})
/** `14:30`, with `seconds` `14:30:00`, or `null`. Choosing an hour first makes it a whole one. */
const model = defineModel<string | null>()

const props = useDefaults(_props, 'MClock')
const context = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const locale = computed(() => props.locale ?? context.locale.value)
const has12 = computed(() => props.hour12 ?? isHour12(locale.value))
const periods = computed(() => dayPeriods(locale.value))
const step = computed(() => Math.min(60, Math.max(1, Math.round(props.step ?? (props.variant === 'dial'
  ? 1
  : 5)))))
const canChange = computed(() => !props.disabled && !props.readonly)

/* ── The time ── */

const clock = computed(() => readTime(model.value))
const limits = computed<TimeLimits>(() => ({
  min: props.min,
  max: props.max,
  isTaken: props.disabledTimes,
  withSeconds: props.seconds,
}))
const HOURS = Array.from({ length: 24 }, (_, hour) => hour)
const minutes = computed(() => Array.from({
  length: Math.ceil(60 / step.value),
}, (_, index) => index * step.value))
const SECONDS = Array.from({ length: 60 }, (_, second) => second)

/** The time itself, or the first one that has this part and can be chosen. */
function nearest(wanted: Clock, unit: TimeUnit): Clock | undefined {
  if (isAllowed(wanted, limits.value))
    return wanted
  if (unit === 'second')
    return undefined
  const seconds = props.seconds
    ? SECONDS
    : [0]
  for (const minute of unit === 'hour'
    ? minutes.value
    : [wanted.minute]) {
    for (const second of seconds) {
      const time = { ...wanted, minute, second }
      if (isAllowed(time, limits.value))
        return time
    }
  }
  return undefined
}
function wantedWith(unit: TimeUnit, value: number): Clock {
  const wanted = {
    hour: 0,
    minute: 0,
    second: 0,
    ...clock.value,
    [unit]: value,
  }
  // Without a time, a minute is one of the first hour that has it.
  if (!clock.value && unit !== 'hour')
    wanted.hour = HOURS.find(hour => isAllowed({ ...wanted, hour }, limits.value)) ?? 0
  return wanted
}
const isDisabled = (unit: TimeUnit, value: number): boolean => !!props.disabled || !nearest(wantedWith(unit, value), unit)
/** What was chosen here. The columns then stay as they are: whoever pressed is still looking at them. */
let ownChoice: string | undefined
function set(unit: TimeUnit, value: number): void {
  const time = canChange.value && nearest(wantedWith(unit, value), unit)
  if (!time)
    return
  const text = writeTime(time, props.seconds)
  if (text === model.value)
    return
  ownChoice = text
  model.value = text
}

const period = computed(() => clock.value && Number(clock.value.hour >= 12))
/** To the same hour of the other half. */
function setPeriod(value: number): void {
  if (period.value === value)
    return
  const first = value * 12
  const same = first + (clock.value?.hour ?? 0) % 12
  const hour = [
    same,
    ...HOURS.slice(first, first + 12),
  ].find(hour => !isDisabled('hour', hour))
  if (hour !== undefined)
    set('hour', hour)
}
const isPeriodDisabled = (value: number): boolean => !!props.disabled || HOURS.slice(value * 12, value * 12 + 12).every(hour => isDisabled('hour', hour))

const digits = computed(() => new Intl.NumberFormat(locale.value, { minimumIntegerDigits: 2, useGrouping: false }))
function labelOf(unit: TimeUnit, value: number): string {
  return digits.value.format(unit === 'hour' && has12.value
    ? value % 12 || 12
    : value)
}

/* ── Columns ── */

interface Option {
  value: number
  label: string
  isSelected: boolean
  isDisabled: boolean
}
interface Column {
  unit: TimeUnit | 'dayPeriod'
  options: Option[]
}
const columns = computed<Column[]>(() => {
  if (props.variant !== 'columns')
    return []
  const column = (unit: TimeUnit, values: number[]): Column => ({
    unit,
    options: values.map(value => ({
      value,
      label: labelOf(unit, value),
      isSelected: clock.value?.[unit] === value,
      isDisabled: isDisabled(unit, value),
    })),
  })
  const half = (period.value ?? 0) * 12
  return [
    column('hour', has12.value
      ? HOURS.slice(half, half + 12)
      : HOURS),
    column('minute', minutes.value),
    ...(props.seconds
      ? [
          column('second', SECONDS),
        ]
      : []),
    ...(has12.value
      ? [
          {
            unit: 'dayPeriod' as const,
            options: periods.value.map((label, value) => ({
              value,
              label,
              isSelected: period.value === value,
              isDisabled: isPeriodDisabled(value),
            })),
          },
        ]
      : []),
  ]
})
/** One option of each column is a stop for Tab. */
function isStop(column: Column, option: Option): boolean {
  return option === (column.options.find(one => one.isSelected) ?? column.options.find(one => !one.isDisabled) ?? column.options[0])
}
function choose(column: Column, option: Option): void {
  if (option.isDisabled)
    return
  if (column.unit === 'dayPeriod')
    setPeriod(option.value)
  else
    set(column.unit, option.value)
}

const root = useTemplateRef<HTMLElement>('root')
const lists = useTemplateRef<HTMLElement[]>('lists')
/** Not with `scrollIntoView`, which moves the page as well. */
function scrollTo(list: HTMLElement, option: HTMLElement, how: 'center' | 'nearest'): void {
  const top = option.offsetTop - 4
  const bottom = option.offsetTop + option.offsetHeight + 4
  if (how === 'center')
    list.scrollTop = option.offsetTop - (list.clientHeight - option.offsetHeight) / 2
  else if (top < list.scrollTop)
    list.scrollTop = top
  else if (bottom > list.scrollTop + list.clientHeight)
    list.scrollTop = bottom - list.clientHeight
}
/** The chosen ones to the middle. */
function reveal(): void {
  for (const list of lists.value ?? []) {
    const option = list.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.querySelector<HTMLElement>('[role="option"]:not([aria-disabled])')
    if (option)
      scrollTo(list, option, 'center')
  }
}
onMounted(reveal)
watch(model, (value) => {
  if (value !== ownChoice)
    nextTick(reveal)
  ownChoice = undefined
})
function onOptionClick(event: MouseEvent, column: Column, option: Option): void {
  // A press would focus it too, and scroll to an option that is only half there.
  (event.currentTarget as HTMLElement).focus({ preventScroll: true })
  choose(column, option)
}

function onOptionKeydown(event: KeyboardEvent, column: Column, index: number): void {
  const { options } = column
  const list = (event.currentTarget as HTMLElement).parentElement!
  const focusIn = (target: Element | null | undefined): void => {
    event.preventDefault()
    target?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()
  }
  const isRtl = getComputedStyle(list).direction === 'rtl'
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    return focusIn((event.key === 'ArrowRight') === isRtl
      ? list.previousElementSibling
      : list.nextElementSibling)
  }
  const go = (from: number, by: number): number => {
    for (let i = from; i >= 0 && i < options.length; i += by) {
      if (!options[i]!.isDisabled)
        return i
    }
    return index
  }
  const next = {
    'ArrowUp': () => go(index - 1, -1),
    'ArrowDown': () => go(index + 1, 1),
    'Home': () => go(0, 1),
    'End': () => go(options.length - 1, -1),
    'Enter': () => index,
    ' ': () => index,
  }[event.key as 'Enter']?.()
  if (next === undefined)
    return
  event.preventDefault()
  choose(column, options[next]!)
  nextTick(() => {
    const option = list.children[next] as HTMLElement | undefined
    option?.focus({ preventScroll: true })
    if (option)
      scrollTo(list, option, 'nearest')
  })
}

/* ── The dial ── */

const unit = shallowRef<TimeUnit>('hour')
const units = computed<TimeUnit[]>(() => props.seconds
  ? ['hour', 'minute', 'second']
  : ['hour', 'minute'])
const dial = useTemplateRef<HTMLElement>('dial')
const isDragging = shallowRef(false)
const shown = computed(() => clock.value?.[unit.value] ?? (unit.value === 'hour' && has12.value
  ? 12
  : 0))
/** Hours after noon are on a circle of their own when there are 24. */
const isInner = (hour: number): boolean => !has12.value && (hour === 0 || hour > 12)
const INNER = 0.56
const OUTER = 0.82
const numbers = computed(() => {
  const isHours = unit.value === 'hour'
  const values = isHours
    ? has12.value
      ? HOURS.slice((period.value ?? 0) * 12, (period.value ?? 0) * 12 + 12)
      : HOURS
    : Array.from({ length: 12 }, (_, index) => index * 5)
  return values.map((value) => {
    const angle = (value / (isHours ? 12 : 60)) * 2 * Math.PI
    const inner = isHours && isInner(value)
    const reach = (inner ? INNER : OUTER) / 2
    return {
      value,
      label: isHours && has12.value
        ? String(value % 12 || 12)
        : labelOf(unit.value, value).replace(/^0(?=\d)/, isHours && !isInner(value)
            ? ''
            : '0'),
      isInner: inner,
      isSelected: !!clock.value && clock.value[unit.value] === value,
      isDisabled: isDisabled(unit.value, value),
      style: { left: `${(50 + Math.sin(angle) * reach * 100).toFixed(3)}%`, top: `${(50 - Math.cos(angle) * reach * 100).toFixed(3)}%` },
    }
  })
})
const hand = computed(() => ({
  '--mz-reach': unit.value === 'hour' && isInner(shown.value)
    ? INNER
    : OUTER,
  'rotate': `${(shown.value % (unit.value === 'hour'
    ? 12
    : 60)) * (unit.value === 'hour'
    ? 30
    : 6)}deg`,
}))

function point(event: PointerEvent): void {
  const box = dial.value!.getBoundingClientRect()
  const x = event.clientX - box.left - box.width / 2
  const y = event.clientY - box.top - box.height / 2
  const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1
  if (unit.value !== 'hour') {
    const by = unit.value === 'minute'
      ? step.value
      : 1
    return set(unit.value, Math.round(turn * 60 / by) * by % 60)
  }
  const hour = Math.round(turn * 12) % 12
  if (has12.value)
    return set('hour', hour + (period.value ?? 0) * 12)
  const isNear = Math.hypot(x, y) / (box.width / 2) < (INNER + OUTER) / 2
  set('hour', isNear
    ? hour && hour + 12
    : hour || 12)
}
function onPointerdown(event: PointerEvent): void {
  if (event.button !== 0 || !canChange.value)
    return
  dial.value!.setPointerCapture?.(event.pointerId)
  isDragging.value = true
  point(event)
}
function onPointermove(event: PointerEvent): void {
  if (isDragging.value)
    point(event)
}
function onPointerup(event: PointerEvent): void {
  if (!isDragging.value)
    return
  isDragging.value = false
  if (event.type === 'pointerup')
    goOn()
}
/** After the hour comes the minute. */
function goOn(): void {
  if (clock.value)
    unit.value = units.value[units.value.indexOf(unit.value) + 1] ?? unit.value
}
function onDialKeydown(event: KeyboardEvent): void {
  const { key } = event
  if (key === 'Enter' && unit.value !== units.value.at(-1)) {
    event.preventDefault()
    return goOn()
  }
  const size = unit.value === 'hour'
    ? 24
    : 60
  const by = unit.value === 'minute'
    ? step.value
    : 1
  const current = clock.value?.[unit.value]
  const direction = {
    ArrowUp: 1,
    ArrowRight: 1,
    ArrowDown: -1,
    ArrowLeft: -1,
    PageUp: 5,
    PageDown: -5,
  }[key]
  if (!direction && key !== 'Home' && key !== 'End')
    return
  event.preventDefault()
  if (!direction) {
    return set(unit.value, key === 'Home'
      ? 0
      : size - by)
  }
  const sign = Math.sign(direction)
  let next = current === undefined
    ? 0
    : (Math.round(current / by) + direction) * by
  // Over what cannot be chosen
  for (let i = 0; i < size; i++, next += sign * by) {
    const value = ((next % size) + size) % size
    if (!isDisabled(unit.value, value))
      return set(unit.value, value)
  }
}

/* ── What it looks like ── */

const recipe = useThemeRecipe({ material: clockMaterial, normal: clockNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  dragging: isDragging.value,
}))
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])

defineExpose({
  /** Moves focus to the hours. */
  focus: () => root.value?.querySelector<HTMLElement>(props.variant === 'dial'
    ? '[role="slider"]'
    : '[role="option"][tabindex="0"]')?.focus({ preventScroll: true }),
})
</script>

<template>
  <div
    ref="root"
    role="group"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], surfaceClass(props), props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    :aria-disabled="props.disabled ? 'true' : undefined"
  >
    <template v-if="props.variant === 'dial'">
      <div :class="ui.display({ class: props.ui?.display })">
        <!-- Hours come first in every language. -->
        <div :class="ui.digits({ class: props.ui?.digits })" dir="ltr">
          <template v-for="(one, index) in units" :key="one">
            <span v-if="index" aria-hidden="true">:</span>
            <button
              type="button"
              :aria-pressed="unit === one"
              :aria-label="`${unitName(locale, one)} ${clock ? labelOf(one, clock[one]) : ''}`"
              :disabled="props.disabled"
              :class="ui.part({ class: [radius, props.ui?.part] })"
              @click="unit = one"
            >
              {{ clock ? labelOf(one, clock[one]) : '--' }}
            </button>
          </template>
        </div>
        <div v-if="has12" role="group" :aria-label="unitName(locale, 'dayPeriod')" :class="ui.periods({ class: [radius, props.ui?.periods] })">
          <button
            v-for="(name, index) in periods"
            :key="name"
            type="button"
            :aria-pressed="period === index"
            :disabled="isPeriodDisabled(index) || props.readonly"
            :class="ui.period({ class: props.ui?.period })"
            @click="setPeriod(index)"
          >
            {{ name }}
          </button>
        </div>
      </div>

      <div
        ref="dial"
        role="slider"
        tabindex="0"
        :aria-label="unitName(locale, unit)"
        :aria-valuemin="0"
        :aria-valuemax="unit === 'hour' ? 23 : 59"
        :aria-valuenow="clock?.[unit] ?? 0"
        :aria-valuetext="clock ? labelOf(unit, clock[unit]) : '--'"
        :aria-disabled="props.disabled ? 'true' : undefined"
        :aria-readonly="props.readonly ? 'true' : undefined"
        :data-disabled="props.disabled ? '' : undefined"
        :data-readonly="props.readonly ? '' : undefined"
        :class="ui.dial({ class: props.ui?.dial })"
        @pointerdown="onPointerdown"
        @pointermove="onPointermove"
        @pointerup="onPointerup"
        @pointercancel="onPointerup"
        @keydown="onDialKeydown"
      >
        <div v-if="clock" :class="ui.hand({ class: props.ui?.hand })" :style="hand" />
        <span
          v-for="number in numbers"
          :key="`${unit}${number.value}`"
          aria-hidden="true"
          :class="ui.number({ class: props.ui?.number })"
          :style="number.style"
          :data-inner="number.isInner ? '' : undefined"
          :data-selected="number.isSelected ? '' : undefined"
          :data-disabled="number.isDisabled ? '' : undefined"
        >{{ number.label }}</span>
      </div>
    </template>

    <div
      v-for="column in columns"
      v-else
      :key="column.unit"
      ref="lists"
      role="listbox"
      :aria-label="unitName(locale, column.unit)"
      :aria-readonly="props.readonly ? 'true' : undefined"
      :class="ui.column({ class: props.ui?.column })"
    >
      <div
        v-for="(option, index) in column.options"
        :key="index"
        role="option"
        :tabindex="isStop(column, option) ? 0 : -1"
        :aria-selected="option.isSelected"
        :aria-disabled="option.isDisabled ? 'true' : undefined"
        :class="ui.option({ class: [radius, props.ui?.option] })"
        @mousedown.prevent
        @click="onOptionClick($event, column, option)"
        @keydown="onOptionKeydown($event, column, index)"
      >
        {{ option.label }}
      </div>
    </div>

    <input v-if="props.name" type="hidden" :name="props.name" :value="model ?? ''" :disabled="props.disabled">
  </div>
</template>
