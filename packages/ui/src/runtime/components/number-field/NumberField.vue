<script setup lang="ts">
import type { NumberFieldProps } from './number-field'
import { computed, mergeProps, useAttrs, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import Field from '../../internal/Field.vue'
import { useHold } from '../../internal/useHold'
import { useTextControl } from '../../internal/useTextControl'
import { createNumberText, decimalsOf, numberAffixes, stepFrom } from '../../utils/number'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NumberFieldProps>(), {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  clamp: true,
  controls: 'stacked',
  incrementLabel: 'Increase',
  decrementLabel: 'Decrease',
  // Would otherwise be `false` when absent.
  icon: undefined,
  clearLabel: 'Clear',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The clear button was pressed. */
  clear: []
}>()
const slots = defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the icon before the number. A floating label on the line then stays up. */
  leading?: () => unknown
  /** Replaces `prefix`. */
  prefix?: () => unknown
  /** Replaces `suffix`. */
  suffix?: () => unknown
  /** Replaces the icon after the number. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
}>()
/** The number, or `null` when it is empty. It changes while typing, or when the field is left with `v-model.lazy`. */
const [model, modifiers] = defineModel<number | null, 'lazy'>()

const props = useDefaults(_props, 'MNumberField')
const attrs = useAttrs()
const context = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const locale = computed(() => props.locale ?? context.locale.value)
const isPercent = computed(() => props.format?.style === 'percent')
const step = computed(() => props.step || (isPercent.value
  ? 0.01
  : 1))
const decimals = computed(() => {
  const own = props.decimals ?? props.format?.maximumFractionDigits
  if (own !== undefined)
    return own
  const ofStep = decimalsOf(step.value) - (isPercent.value
    ? 2
    : 0)
  return Math.max(0, ofStep, props.format?.minimumFractionDigits ?? 0, props.format?.style === 'currency'
    ? new Intl.NumberFormat(locale.value, props.format).resolvedOptions().maximumFractionDigits ?? 0
    : 0)
})
const numberText = computed(() => createNumberText({
  locale: locale.value,
  format: props.format,
  decimals: decimals.value,
  negative: props.min === undefined || props.min < 0,
}))

/** The number as JavaScript writes it, which is what the mask works with. */
const text = computed({
  get: () => typeof model.value === 'number' && Number.isFinite(model.value)
    ? String(model.value)
    : '',
  set: (raw) => {
    const next = raw === ''
      ? null
      : Number(raw)
    if (next !== (model.value ?? null))
      model.value = next
  },
})
const { input, value, bind, nativeError, clear, refresh } = useTextControl(text, modifiers, {
  masker: () => numberText.value,
  raw: () => true,
  correct,
})
/** Between the smallest and the largest number. */
function correct(raw: string): string {
  return raw === '' || !props.clamp
    ? raw
    : String(Math.min(props.max ?? Infinity, Math.max(props.min ?? -Infinity, Number(raw))))
}
const number = computed(() => text.value === ''
  ? null
  : Number(text.value))
const affixes = computed(() => numberAffixes(locale.value, props.format, number.value))

const canChange = computed(() => !props.disabled && !props.readonly)
const canIncrease = computed(() => canChange.value && (number.value === null || props.max === undefined || number.value < props.max))
const canDecrease = computed(() => canChange.value && (number.value === null || props.min === undefined || number.value > props.min))
const hasClear = computed(() => props.clearable && canChange.value && value.value !== '')

/** What is in the field now. With `lazy` the model does not know yet. */
function current(): number | null {
  const raw = input.value
    ? numberText.value.read(input.value.value).raw
    : text.value
  return raw === ''
    ? null
    : Number(raw)
}
/** Returns whether it can go on in this direction. */
function change(by: number): boolean {
  if (!canChange.value)
    return false
  const from = current()
  const next = stepFrom(from, by, { step: step.value, min: props.min, max: props.max })
  // Above the largest number, a step up would otherwise make it smaller.
  if (from !== null && (by > 0
    ? next <= from
    : next >= from)) {
    return false
  }
  text.value = String(next)
  refresh()
  return true
}
/** Typed, and not looked at since. A number that nobody touched stays as it is. */
let isTyped = false
/** The text becomes what it would be if the number had come from the model. */
function settle(): void {
  if (isTyped && canChange.value && !modifiers.lazy)
    text.value = correct(text.value)
  isTyped = false
  refresh()
}

const listeners = {
  onInput() {
    isTyped = true
  },
  onBlur: settle,
  onKeydown(event: KeyboardEvent) {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey)
      return
    // Before the form is submitted
    if (event.key === 'Enter') {
      if (modifiers.lazy && isTyped)
        text.value = correct(numberText.value.read(input.value!.value).raw)
      return settle()
    }
    const by = {
      ArrowUp: event.shiftKey ? 10 : 1,
      ArrowDown: event.shiftKey
        ? -10
        : -1,
      PageUp: 10,
      PageDown: -10,
    }[event.key]
    if (!by)
      return
    event.preventDefault()
    change(by)
  },
}

function holdFor(by: number): Record<string, (event: any) => void> {
  const hold = useHold(() => change(by), canChange)
  return {
    ...hold,
    // The field keeps or gets focus. Not with a finger, which would open the keyboard.
    onMousedown: (event: MouseEvent) => event.preventDefault(),
    onPointerdown(event: PointerEvent) {
      if (event.pointerType === 'mouse')
        input.value?.focus()
      hold.onPointerdown!(event)
    },
  }
}
const steps = {
  increase: holdFor(1),
  decrease: holdFor(-1),
}

/** What is for the native input: everything but the style. */
const rest = computed(() => ({
  autocomplete: 'off',
  autocorrect: 'off',
  spellcheck: 'false',
  // iPhones have no minus on their number pads.
  inputmode: (props.min !== undefined && props.min < 0
    ? 'text'
    : decimals.value > 0
      ? 'decimal'
      : 'numeric') as 'text' | 'decimal' | 'numeric',
  ...attrs,
  style: undefined,
}))
const spin = computed(() => ({
  'role': 'spinbutton',
  'aria-valuenow': number.value ?? undefined,
  'aria-valuemin': Number.isFinite(props.min)
    ? props.min
    : undefined,
  'aria-valuemax': Number.isFinite(props.max)
    ? props.max
    : undefined,
  'aria-valuetext': number.value === null
    ? undefined
    : [props.prefix ?? affixes.value.prefix, value.value, props.suffix ?? affixes.value.suffix].filter(Boolean).join(' '),
  // The text is for people. A hidden input has the number for the form.
  'name': undefined,
}))

function onClear(): void {
  clear()
  emit('clear')
}

defineExpose({
  /** The native input. */
  input,
  focus: () => input.value?.focus(),
  select: () => input.value?.select(),
  /** One step up, or as many as you say. */
  increment: (by = 1) => change(by),
  decrement: (by = 1) => change(-by),
})
</script>

<template>
  <Field
    :id="id"
    :settings="props"
    :controls="props.controls"
    :style="attrs.style as string"
    :described-by="attrs['aria-describedby'] as string"
    :error="props.error || nativeError"
    :prefix="props.prefix ?? affixes.prefix"
    :suffix="props.suffix ?? affixes.suffix"
    :still="animationDisabled"
    :motion-attr="motionAttr"
    @press="input?.focus()"
  >
    <template v-if="slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="props.controls === 'split'" #start="{ steps: box, step: button, stepIcon }">
      <div :class="box">
        <button type="button" tabindex="-1" :aria-label="props.decrementLabel" :aria-controls="id" :disabled="!canDecrease" :class="button" v-bind="steps.decrease">
          <MIcon name="remove" :class="stepIcon" />
        </button>
      </div>
    </template>
    <template v-if="slots.leading" #leading>
      <slot name="leading" />
    </template>
    <template v-if="slots.prefix" #prefix>
      <slot name="prefix" />
    </template>
    <template #default="{ control, inputClass, floating }">
      <input
        v-bind="mergeProps(rest, bind, listeners, control, spin)"
        ref="input"
        type="text"
        :placeholder="props.placeholder ?? (floating ? ' ' : undefined)"
        :class="inputClass"
      >
      <input v-if="props.name" type="hidden" :name="props.name" :value="text" :disabled="props.disabled">
    </template>
    <template v-if="slots.suffix" #suffix>
      <slot name="suffix" />
    </template>
    <template v-if="hasClear" #buttons="{ button, buttonIcon, buttonRipple }">
      <!-- Not a stop for Tab: whoever uses the keys can empty a field with them. -->
      <button type="button" tabindex="-1" :aria-label="props.clearLabel" :class="button" @mousedown.prevent @click="onClear">
        <MRipple :ui="buttonRipple" />
        <MIcon name="close" :class="buttonIcon" />
      </button>
    </template>
    <template v-if="slots.trailing" #trailing>
      <slot name="trailing" />
    </template>
    <template v-if="props.controls !== 'none'" #end="{ steps: box, step: button, stepIcon }">
      <div :class="box">
        <button type="button" tabindex="-1" :aria-label="props.incrementLabel" :aria-controls="id" :disabled="!canIncrease" :class="button" v-bind="steps.increase">
          <MIcon :name="props.controls === 'split' ? 'add' : 'keyboard_arrow_up'" :class="stepIcon" />
        </button>
        <button v-if="props.controls === 'stacked'" type="button" tabindex="-1" :aria-label="props.decrementLabel" :aria-controls="id" :disabled="!canDecrease" :class="button" v-bind="steps.decrease">
          <MIcon name="keyboard_arrow_down" :class="stepIcon" />
        </button>
      </div>
    </template>
    <template v-if="slots.description" #description>
      <slot name="description" />
    </template>
  </Field>
</template>
