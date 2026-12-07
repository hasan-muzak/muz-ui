<script setup lang="ts" generic="T extends SliderValue">
import type { CSSProperties } from 'vue'
import type { SliderMark, SliderProps, SliderValue } from './slider'
import { useElementHover } from '@vueuse/core'
import { computed, nextTick, ref, shallowRef, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { onFormReset } from '../../internal/formReset'
import { toLength } from '../../utils/length'
import { RADIUS_CLASS } from '../../utils/radius'
import { fractionOf, moveBy, segmentsOf, snap } from '../../utils/slider'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import { sliderMaterial } from './slider.material'
import { sliderNormal } from './slider.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
  minDistance: 0,
  variant: 'line',
  orientation: 'horizontal',
  valueLabel: 'auto',
  valuePlacement: 'top',
  color: 'primary',
  size: 'md',
  startLabel: 'From',
  endLabel: 'To',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Once the thumb is let go, and after each key. Receives the value. */
  change: [value: T]
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the text of the value beside the label. Receives the `text`. */
  value?: (props: { text: string }) => unknown
  /** Before the line, such as a button. */
  leading?: () => unknown
  /** After the line, such as a number field. */
  trailing?: () => unknown
  /** Replaces the text above each thumb. */
  bubble?: (props: { value: number, text: string, index: number }) => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
}>()
/** A number, or two in a list for a range. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MSlider')
const attrs = useAttrs()
const { locale } = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const isVertical = computed(() => props.orientation === 'vertical')
const isRange = computed(() => Array.isArray(model.value))
const isInvalid = computed(() => !!props.invalid || !!props.error)
const canChange = computed(() => !props.disabled && !props.readonly)

/* ── Numbers ── */

const ownMarks = computed<SliderMark[]>(() => Array.isArray(props.marks)
  ? props.marks.map(mark => typeof mark === 'number'
      ? { value: mark }
      : mark).sort((a, b) => a.value - b.value)
  : [])
const scale = computed(() => {
  const min = props.min ?? 0
  const max = Math.max(min, props.max ?? 100)
  return {
    min,
    max,
    step: typeof props.step === 'number' && props.step > 0
      ? props.step
      : 1,
    values: props.step === 'marks'
      ? ownMarks.value.map(mark => mark.value).filter(value => value >= min && value <= max)
      : undefined,
  }
})
const origin = computed(() => Math.min(scale.value.max, Math.max(scale.value.min, props.origin ?? scale.value.min)))
/** As they are shown. A value from outside stays what it is, even between two steps. */
const values = computed<number[]>(() => {
  const { min, max } = scale.value
  const given = Array.isArray(model.value)
    ? model.value
    : [model.value ?? origin.value]
  return given.map(value => Math.min(max, Math.max(min, Number(value) || 0)))
})
const segments = computed(() => segmentsOf(values.value.map(value => fractionOf(value, scale.value)), fractionOf(origin.value, scale.value)))
const marks = computed(() => {
  const { min, max, step } = scale.value
  const count = Math.floor((max - min) / step)
  const list = props.marks === true
    // More than these would be a line of their own.
    ? count <= 100
      ? Array.from({ length: count + 1 }, (_, index): SliderMark => ({
          value: moveBy(min, index, scale.value),
        }))
      : []
    : ownMarks.value
  return list.map((mark) => {
    const at = fractionOf(mark.value, scale.value)
    return {
      ...mark,
      at,
      isFilled: segments.value.some(segment => segment.isFilled && at >= segment.from && at <= segment.to),
    }
  })
})

const formatter = computed(() => {
  const { format } = props
  return typeof format === 'function'
    ? format
    : (value: number) => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 20, ...format }).format(value)
})
const texts = computed(() => values.value.map(value => formatter.value(value)))
const text = computed(() => texts.value.join(' – '))

/* ── Changes ── */

/** Puts one of them somewhere, as far as the other one lets it. */
function set(index: number, value: number): boolean {
  const next = [...values.value]
  let to = snap(value, scale.value)
  if (isRange.value) {
    const distance = Math.max(0, props.minDistance ?? 0)
    const other = next[1 - index]!
    if (index === 0 && to > other - distance)
      to = Math.max(scale.value.min, snap(other - distance, scale.value))
    if (index === 1 && to < other + distance)
      to = Math.min(scale.value.max, snap(other + distance, scale.value))
    // Between two steps, the nearest one can be too close.
    if ((index === 0 && to > other - distance) || (index === 1 && to < other + distance))
      return false
  }
  if (to === next[index])
    return false
  next[index] = to
  model.value = (isRange.value
    ? next
    : to) as T
  return true
}
function commit(): void {
  nextTick(() => emit('change', model.value as T))
}

/* ── The pointer ── */

const control = useTemplateRef<HTMLElement>('control')
const rail = useTemplateRef<HTMLElement>('rail')
const inputs = useTemplateRef<HTMLInputElement[]>('inputs')
const isHovered = useElementHover(control)
/** The thumb that is moved. */
const dragged = ref<number>()
const focused = ref<number>()
/** How far from its middle it was taken, so that it does not jump. */
let grip = 0
let before: T | undefined
/** Both are in one place, and which one is meant shows with the first move. */
let isUndecided = false

function fractionAt(event: PointerEvent): number {
  const box = rail.value!.getBoundingClientRect()
  if (isVertical.value)
    return (box.bottom - event.clientY) / (box.height || 1)
  const fraction = (event.clientX - box.left) / (box.width || 1)
  return getComputedStyle(rail.value!).direction === 'rtl'
    ? 1 - fraction
    : fraction
}
const valueAt = (fraction: number): number => scale.value.min + fraction * (scale.value.max - scale.value.min)

function onPointerdown(event: PointerEvent): void {
  if (event.button !== 0 || !canChange.value || dragged.value !== undefined)
    return
  const at = fractionAt(event)
  const places = values.value.map(value => fractionOf(value, scale.value))
  const pressed = (event.target as Element).closest<HTMLElement>('[data-mz-thumb]')
  const isTogether = places.length > 1 && places[0] === places[1]
  const index = pressed && !isTogether
    ? Number(pressed.dataset.mzThumb)
    : places.length > 1 && (Math.abs(at - places[1]!) < Math.abs(at - places[0]!) || (isTogether && at > places[1]!))
      ? 1
      : 0
  before = model.value
  isUndecided = isTogether && !!pressed
  grip = pressed
    ? at - places[index]!
    : 0
  dragged.value = index
  control.value!.setPointerCapture?.(event.pointerId)
  inputs.value?.[index]?.focus({ preventScroll: true })
  if (!pressed)
    set(index, valueAt(at))
}
function onPointermove(event: PointerEvent): void {
  if (dragged.value === undefined)
    return
  const value = valueAt(fractionAt(event) - grip)
  if (isUndecided) {
    const target = snap(value, scale.value)
    if (target === values.value[0])
      return
    isUndecided = false
    dragged.value = target < values.value[0]!
      ? 0
      : 1
    inputs.value?.[dragged.value]?.focus({ preventScroll: true })
  }
  set(dragged.value, value)
}
function onPointerup(): void {
  if (dragged.value === undefined)
    return
  dragged.value = undefined
  if (String(before) !== String(model.value))
    commit()
}
/** The page scrolls instead: the finger was not meant for this. */
function onPointercancel(): void {
  if (dragged.value !== undefined)
    model.value = before as T
  dragged.value = undefined
}

/* ── The keyboard ── */

function onKeydown(event: KeyboardEvent, index: number): void {
  if (event.ctrlKey || event.metaKey || event.altKey)
    return
  const isRtl = !isVertical.value && getComputedStyle(rail.value!).direction === 'rtl'
  const { min, max, step, values: only } = scale.value
  const many = only
    ? 2
    : Math.max(2, Math.round((max - min) / step / 10))
  const by = {
    ArrowUp: 1,
    ArrowDown: -1,
    ArrowRight: isRtl
      ? -1
      : 1,
    ArrowLeft: isRtl
      ? 1
      : -1,
    PageUp: many,
    PageDown: -many,
  }[event.key]
  const value = values.value[index]!
  const to = by !== undefined
    ? moveBy(value, event.shiftKey && Math.abs(by) === 1
        ? by * many
        : by, scale.value)
    : event.key === 'Home'
      ? min
      : event.key === 'End'
        ? max
        : undefined
  if (to === undefined)
    return
  // Otherwise the browser moves it, by its own rules.
  event.preventDefault()
  if (canChange.value && set(index, to))
    commit()
}
/** From a screen reader, which moves the native input itself. */
function onInput(event: Event, index: number): void {
  const el = event.target as HTMLInputElement
  const value = Number(el.value)
  const current = values.value[index]!
  const isChanged = canChange.value && value !== current && set(index, scale.value.values
    ? moveBy(current, value > current
        ? 1
        : -1, scale.value)
    : value)
  if (isChanged)
    commit()
  nextTick(() => {
    el.value = String(values.value[index])
  })
}
function onFocus(index: number): void {
  focused.value = index
}
function onBlur(): void {
  focused.value = undefined
}

const initial = shallowRef(model.value)
onFormReset(() => inputs.value?.[0], () => {
  model.value = (Array.isArray(initial.value)
    ? [...initial.value]
    : initial.value) as T
  // The browser has written its own value.
  nextTick(() => inputs.value?.forEach((el, index) => {
    el.value = String(values.value[index])
  }))
})

/* ── What it looks like ── */

const measures = computed(() => ({
  '--mz-track': toLength(props.trackSize),
  '--mz-thumb-size': toLength(props.thumbSize),
  '--mz-thumb': toLength(props.thumbWidth),
}))
const recipe = useThemeRecipe({ material: sliderMaterial, normal: sliderNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  orientation: props.orientation,
  size: props.size,
  placement: isVertical.value
    ? 'side'
    : props.valuePlacement,
  dragging: dragged.value !== undefined,
  marked: marks.value.some(mark => mark.label),
}))
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])

const percent = (fraction: number): string => `${Number((fraction * 100).toFixed(4))}%`
function placeOf(fraction: number): CSSProperties {
  return isVertical.value
    ? {
        bottom: percent(fraction),
      }
    : {
        insetInlineStart: percent(fraction),
      }
}
/** A dot at an end stays on a thick line, whose end is further out than it is round. */
function insideOf(fraction: number): CSSProperties {
  const place = `clamp(var(--mz-mark-inset, 0px), ${percent(fraction)}, 100% - var(--mz-mark-inset, 0px))`
  return isVertical.value
    ? { bottom: place }
    : { insetInlineStart: place }
}
/** At its ends the line goes on to the edge of the thumb's place, and at a thumb it can keep its distance. */
function spanOf(segment: typeof segments.value[number]): CSSProperties {
  const edge = (at: number, isEnd: boolean, hasThumb: boolean): string => {
    const outside = isEnd && 'calc(var(--mz-thumb) / -2)'
    if (hasThumb)
      return `calc(${percent(at)} + var(--mz-gap, 0px))`
    return outside || percent(at)
  }
  const start = edge(segment.from, segment.from === 0, segment.thumbBefore)
  const end = edge(1 - segment.to, segment.to === 1, segment.thumbAfter)
  return isVertical.value
    ? { bottom: start, top: end }
    : { insetInlineStart: start, insetInlineEnd: end }
}
function isShown(index: number): boolean {
  return props.valueLabel === 'always' || (props.valueLabel !== 'never' && (dragged.value === undefined
    ? focused.value === index || (isHovered.value && canChange.value)
    : dragged.value === index))
}

defineExpose({
  focus: () => inputs.value?.[0]?.focus(),
})
</script>

<template>
  <div
    :role="isRange ? 'group' : undefined"
    :aria-labelledby="isRange && ($slots.label || props.label) ? `${id}-label` : undefined"
    :aria-label="isRange ? attrs['aria-label'] as string : undefined"
    :class="ui.root({ class: [TONE_CLASS[isInvalid ? 'error' : props.color ?? 'primary'], props.ui?.root, props.class] })"
    :style="attrs.style as string"
    :data-invalid="isInvalid ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.label || props.label || $slots.value || props.showValue" :class="ui.header({ class: props.ui?.header })">
      <label v-if="$slots.label || props.label" :id="`${id}-label`" :for="id" :class="ui.label({ class: props.ui?.label })"><slot name="label">{{ props.label }}</slot></label>
      <span v-if="$slots.value || props.showValue" aria-hidden="true" :class="ui.value({ class: props.ui?.value })"><slot name="value" :text="text"><bdi>{{ text }}</bdi></slot></span>
    </div>

    <div :class="ui.row({ class: props.ui?.row })">
      <slot name="leading">
        <MIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
      </slot>
      <div
        ref="control"
        :class="ui.control({ class: props.ui?.control })"
        :style="measures"
        :data-disabled="props.disabled ? '' : undefined"
        :data-readonly="props.readonly ? '' : undefined"
        @mousedown.prevent
        @pointerdown="onPointerdown"
        @pointermove="onPointermove"
        @pointerup="onPointerup"
        @pointercancel="onPointercancel"
      >
        <div ref="rail" :class="ui.rail({ class: props.ui?.rail })">
          <div
            v-for="(segment, index) in segments"
            :key="index"
            :class="ui.track({ class: [radius, props.ui?.track] })"
            :style="spanOf(segment)"
            :data-filled="segment.isFilled ? '' : undefined"
            :data-first="index === 0 ? '' : undefined"
            :data-last="index === segments.length - 1 ? '' : undefined"
          />
          <template v-for="mark in marks" :key="mark.value">
            <div data-mz-mark :class="ui.mark({ class: props.ui?.mark })" :style="insideOf(mark.at)" :data-filled="mark.isFilled ? '' : undefined" />
            <div v-if="mark.label" aria-hidden="true" :class="ui.markLabel({ class: props.ui?.markLabel })" :style="placeOf(mark.at)" :data-filled="mark.isFilled ? '' : undefined">
              <bdi>{{ mark.label }}</bdi>
            </div>
          </template>
          <div
            v-for="(value, index) in values"
            :key="index"
            :class="ui.thumb({ class: [radius, props.ui?.thumb] })"
            :style="[placeOf(fractionOf(value, scale)), focused === index ? { zIndex: 2 } : undefined]"
            :data-mz-thumb="index"
            :data-dragging="dragged === index ? '' : undefined"
            :data-disabled="canChange ? undefined : ''"
          >
            <input
              v-bind="{ ...attrs, 'style': undefined, 'aria-label': isRange ? undefined : attrs['aria-label'] }"
              :id="index ? `${id}-end` : id"
              ref="inputs"
              type="range"
              :name="props.name"
              :min="scale.min"
              :max="scale.max"
              :step="scale.values ? 'any' : scale.step"
              :value="value"
              :disabled="props.disabled"
              :aria-label="isRange ? (index ? props.endLabel : props.startLabel) : attrs['aria-label'] as string"
              :aria-valuetext="texts[index]"
              :aria-orientation="props.orientation"
              :aria-readonly="props.readonly ? 'true' : undefined"
              :aria-invalid="isInvalid ? 'true' : undefined"
              :aria-describedby="[attrs['aria-describedby'], `${id}-support`].filter(Boolean).join(' ')"
              :class="ui.input({ class: props.ui?.input })"
              @keydown="onKeydown($event, index)"
              @input="onInput($event, index)"
              @change.stop
              @focus="onFocus(index)"
              @blur="onBlur"
            >
            <span v-if="props.valueLabel !== 'never'" aria-hidden="true" :class="ui.bubble({ class: props.ui?.bubble })" :data-shown="isShown(index) ? '' : undefined">
              <slot name="bubble" :value="value" :text="texts[index]!" :index="index"><bdi>{{ texts[index] }}</bdi></slot>
            </span>
          </div>
        </div>
      </div>
      <slot name="trailing">
        <MIcon v-if="props.trailingIcon" :name="props.trailingIcon" :class="ui.icon({ class: props.ui?.icon })" />
      </slot>
    </div>

    <div :id="`${id}-support`" :class="ui.support({ class: props.ui?.support })">
      <div v-if="props.error" :class="ui.error({ class: props.ui?.error })">
        <MIcon name="error" :class="ui.errorIcon({ class: props.ui?.errorIcon })" />
        <span :class="ui.errorText({ class: props.ui?.errorText })">{{ props.error }}</span>
      </div>
      <div v-else-if="$slots.description || props.description" :class="ui.description({ class: props.ui?.description })">
        <slot name="description">
          {{ props.description }}
        </slot>
      </div>
    </div>
  </div>
</template>
