<script setup lang="ts">
import type { TextareaProps } from './textarea'
import { computed, mergeProps, useAttrs, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Field from '../../internal/Field.vue'
import { useTextControl } from '../../internal/useTextControl'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { textareaMaterial } from './textarea.material'
import { textareaNormal } from './textarea.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TextareaProps>(), {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  rows: 3,
  resize: 'auto',
  // Would otherwise be `false` when absent.
  icon: undefined,
  clearLabel: 'Clear',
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
  /** Replaces the icon after the text. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
}>()
/** The text. `v-model.trim` and `v-model.lazy` work as on a native textarea. */
const [model, modifiers] = defineModel<string | null, 'trim' | 'lazy'>()

const props = useDefaults(_props, 'MTextarea')
const attrs = useAttrs()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const { input, value, bind, nativeError, clear } = useTextControl(model, modifiers)
/** What is for the native element: everything but the style. */
const rest = computed(() => ({ ...attrs, style: undefined }))

const hasClear = computed(() => !props.disabled && !props.readonly && value.value !== '' && props.clearable)
const counter = computed(() => {
  if (!props.counter)
    return undefined
  return props.maxlength === undefined
    ? String(value.value.length)
    : `${value.value.length}/${props.maxlength}`
})

const recipe = useThemeRecipe({ material: textareaMaterial, normal: textareaNormal })
const ui = computed(() => recipe.value({
  resize: props.resize,
  endless: props.resize === 'auto' && !props.maxRows,
}))

function onClear(): void {
  clear()
  emit('clear')
}

defineExpose({
  /** The native textarea. */
  input,
  focus: () => input.value?.focus(),
  select: () => input.value?.select(),
})
</script>

<template>
  <Field
    :id="id"
    multiline
    :settings="props"
    :style="attrs.style as string"
    :described-by="attrs['aria-describedby'] as string"
    :error="props.error || nativeError"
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
    <template #default="{ control, inputClass, floating }">
      <div :class="ui.area({ class: props.ui?.area })">
        <!-- The same text in the same cell gives the cell its height. Needs no measuring, also not on the server. -->
        <div
          v-if="props.resize === 'auto'"
          aria-hidden="true"
          :class="ui.mirror({ class: props.ui?.mirror })"
          :style="{ '--mz-min-height': `${props.rows}lh`, '--mz-max-height': props.maxRows && `${props.maxRows}lh` }"
        >
          {{ `${value} ` }}
        </div>
        <textarea
          v-bind="mergeProps(rest, bind, control)"
          ref="input"
          :rows="props.resize === 'auto' ? 1 : props.rows"
          :placeholder="props.placeholder ?? (floating ? ' ' : undefined)"
          :maxlength="props.maxlength"
          :class="ui.input({ class: inputClass })"
        />
      </div>
    </template>
    <template v-if="hasClear" #buttons="{ button, buttonIcon, buttonRipple }">
      <!-- Not a stop for Tab: whoever uses the keys can empty a field with them. -->
      <button type="button" tabindex="-1" :aria-label="props.clearLabel" :class="button" @mousedown.prevent @click="onClear">
        <MRipple :ui="buttonRipple" />
        <MIcon name="close" :class="buttonIcon" />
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
