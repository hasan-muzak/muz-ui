<script setup lang="ts">
import type { TextFieldProps } from './text-field'
import { useEventListener } from '@vueuse/core'
import { computed, mergeProps, ref, useAttrs, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Field from '../../internal/Field.vue'
import { useTextControl } from '../../internal/useTextControl'
import { createMasker } from '../../utils/mask'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TextFieldProps>(), {
  type: 'text',
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  // Would otherwise be `false` when absent.
  icon: undefined,
  clearable: undefined,
  clearLabel: 'Clear',
  revealable: true,
  revealLabel: 'Show password',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The clear button was pressed. */
  clear: []
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the icon before the text. A floating label on the line then stays up. */
  leading?: () => unknown
  /** Replaces `prefix`. */
  prefix?: () => unknown
  /** Replaces `suffix`. */
  suffix?: () => unknown
  /** Replaces the icon after the text. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
}>()
/** The text. `v-model.trim` and `v-model.lazy` work as on a native input. */
const [model, modifiers] = defineModel<string | null, 'trim' | 'lazy'>()

const props = useDefaults(_props, 'MTextField')
const attrs = useAttrs()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const masker = computed(() => props.mask && props.mask.length !== 0
  ? createMasker(props.mask)
  : undefined)
const { input, value, bind, nativeError, clear } = useTextControl(model, modifiers, {
  masker: () => masker.value,
  raw: () => !!props.unmasked,
})
/** What is for the native input: everything but the style. A password stays away from spell checkers, also while it shows. */
const rest = computed(() => ({
  // The keyboard of a phone. `tel` has its own.
  ...(masker.value?.isNumeric && props.type === 'text' && { inputmode: 'numeric' as const }),
  ...(props.type === 'password' && { spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off' }),
  ...attrs,
  style: undefined,
}))
const settings = computed(() => ({
  ...props,
  icon: props.icon ?? (props.type === 'search'
    ? 'search'
    : undefined),
}))

const canChange = computed(() => !props.disabled && !props.readonly)
const hasClear = computed(() => canChange.value && value.value !== '' && (props.clearable ?? props.type === 'search'))
const hasReveal = computed(() => props.type === 'password' && props.revealable && !props.disabled)
const isRevealed = ref(false)
// Browsers offer to save it only from a password input.
useEventListener(() => input.value?.form, 'submit', () => {
  isRevealed.value = false
})
const type = computed(() => props.type === 'password' && isRevealed.value && hasReveal.value
  ? 'text'
  : props.type)

const counter = computed(() => {
  if (!props.counter)
    return undefined
  return props.maxlength === undefined
    ? String(value.value.length)
    : `${value.value.length}/${props.maxlength}`
})

function onClear(): void {
  clear()
  emit('clear')
}

defineExpose({
  /** The native input. */
  input,
  focus: () => input.value?.focus(),
  select: () => input.value?.select(),
})
</script>

<template>
  <Field
    :id="id"
    :settings="settings"
    :style="attrs.style as string"
    :described-by="attrs['aria-describedby'] as string"
    :error="props.error || nativeError"
    :prefix="props.prefix"
    :suffix="props.suffix"
    :counter="counter"
    :still="animationDisabled"
    :motion-attr="motionAttr"
    @press="input?.focus()"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.leading" #leading>
      <slot name="leading" />
    </template>
    <template v-if="$slots.prefix" #prefix>
      <slot name="prefix" />
    </template>
    <template #default="{ control, inputClass, floating }">
      <!-- Without a placeholder there would be no telling whether it is empty. -->
      <input
        v-bind="mergeProps(rest, bind, control)"
        ref="input"
        :type="type"
        :placeholder="props.placeholder ?? (floating ? ' ' : undefined)"
        :maxlength="props.maxlength"
        :class="inputClass"
      >
    </template>
    <template v-if="$slots.suffix" #suffix>
      <slot name="suffix" />
    </template>
    <template v-if="hasClear || hasReveal" #buttons="{ button, buttonIcon, buttonRipple }">
      <!-- Not a stop for Tab: whoever uses the keys can empty a field with them. -->
      <button v-if="hasClear" type="button" tabindex="-1" :aria-label="props.clearLabel" :class="button" @mousedown.prevent @click="onClear">
        <MRipple :ui="buttonRipple" />
        <MIcon name="close" :class="buttonIcon" />
      </button>
      <button v-if="hasReveal" type="button" :aria-label="props.revealLabel" :aria-pressed="isRevealed" :aria-controls="id" :class="button" @mousedown.prevent @click="isRevealed = !isRevealed">
        <MRipple :ui="buttonRipple" />
        <MIcon :name="isRevealed ? 'visibility_off' : 'visibility'" :class="buttonIcon" />
      </button>
    </template>
    <template v-if="$slots.trailing" #trailing>
      <slot name="trailing" />
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
  </Field>
</template>
