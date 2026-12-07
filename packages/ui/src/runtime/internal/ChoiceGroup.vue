<script setup lang="ts">
import type { ChoiceGroupProps, ChoiceSize, ChoiceVariant } from '../components/choice/choice'
import type { ComponentDefaults } from '../config'
import { computed, useAttrs, useId } from 'vue'
import { choiceGroupMaterial } from '../components/choice/choice.material'
import { choiceGroupNormal } from '../components/choice/choice.normal'
import MIcon from '../components/icon/Icon.vue'
import MProvider from '../components/provider/Provider.vue'
import { useThemeRecipe } from '../composables/useThemeRecipe'

/** The element, label and messages around a list of choices. Not exported. */
defineOptions({ inheritAttrs: false })

const { role, settings, chips, defaults, motionAttr } = defineProps<{
  role: 'group' | 'radiogroup'
  settings: Omit<ChoiceGroupProps, 'variant' | 'options' | 'size'> & { variant?: string, size?: ChoiceSize | 'xs' }
  /** Only a group of chips: how they are laid out. */
  chips?: 'wrap' | 'scroll'
  /** Defaults for the choices. */
  defaults: ComponentDefaults
  motionAttr?: 'none' | 'full'
}>()
const slots = defineSlots<{
  default?: () => unknown
  label?: () => unknown
  description?: () => unknown
}>()

const attrs = useAttrs()
const id = useId()
const recipe = useThemeRecipe({ material: choiceGroupMaterial, normal: choiceGroupNormal })
const ui = computed(() => recipe.value({
  layout: chips ?? settings.columns ?? settings.orientation,
  variant: chips
    ? 'chip'
    : settings.variant as ChoiceVariant | undefined,
  size: settings.size,
}))
const invalid = computed(() => !!settings.invalid || !!settings.error)
const labelledBy = computed(() => slots.label || settings.label
  ? `${id}-label`
  : attrs['aria-labelledby'] as string | undefined)
const describedBy = computed(() => [
  attrs['aria-describedby'],
  (slots.description || settings.description) && `${id}-description`,
  settings.error && `${id}-error`,
].filter(Boolean).join(' ') || undefined)
</script>

<template>
  <div
    v-bind="attrs"
    :role="role"
    :aria-labelledby="labelledBy"
    :aria-describedby="describedBy"
    :aria-required="role === 'radiogroup' && settings.required ? 'true' : undefined"
    :aria-invalid="role === 'radiogroup' && invalid ? 'true' : undefined"
    :class="ui.root({ class: [settings.ui?.root, settings.class] })"
    :data-disabled="settings.disabled ? '' : undefined"
    :aria-busy="settings.loading ? 'true' : undefined"
    :data-loading="settings.loading ? '' : undefined"
    :data-invalid="invalid ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.label || settings.label || $slots.description || settings.description" :class="ui.header({ class: settings.ui?.header })">
      <div v-if="$slots.label || settings.label" :id="`${id}-label`" :class="ui.label({ class: settings.ui?.label })">
        <slot name="label">
          {{ settings.label }}
        </slot>
        <span v-if="settings.required" aria-hidden="true" :class="ui.required({ class: settings.ui?.required })"> *</span>
      </div>
      <div v-if="$slots.description || settings.description" :id="`${id}-description`" :class="ui.description({ class: settings.ui?.description })">
        <slot name="description">
          {{ settings.description }}
        </slot>
      </div>
    </div>
    <div :class="ui.items({ class: settings.ui?.items })">
      <MProvider local :defaults="defaults" :disable-animation="settings.disableAnimation">
        <slot />
      </MProvider>
    </div>
    <div v-if="settings.error" :id="`${id}-error`" :class="ui.error({ class: settings.ui?.error })">
      <MIcon name="error" :class="ui.errorIcon({ class: settings.ui?.errorIcon })" />
      <span :class="ui.errorText({ class: settings.ui?.errorText })">{{ settings.error }}</span>
    </div>
  </div>
</template>
