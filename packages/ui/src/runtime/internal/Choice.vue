<script setup lang="ts">
import type { ChoiceProps, ChoiceValue } from '../components/choice/choice'
import type { ComponentDefaults } from '../config'
import type { ChoiceState } from './useChoice'
import { computed, useAttrs, useId } from 'vue'
import MBadge from '../components/badge/Badge.vue'
import { choiceMaterial } from '../components/choice/choice.material'
import { choiceNormal } from '../components/choice/choice.normal'
import MIcon from '../components/icon/Icon.vue'
import MProvider from '../components/provider/Provider.vue'
import MRipple from '../components/ripple/Ripple.vue'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../utils/radius'
import { surfaceClass } from '../utils/surface'
import { TONE_CLASS } from '../utils/tone'

/**
 * What a checkbox and a radio button have in common: a native input over
 * everything, the control, and the text. Not exported.
 *
 * The input is on top rather than inside a `<label>`, so that a press anywhere
 * is one native click and links and buttons can still sit next to the text.
 */
defineOptions({ inheritAttrs: false })

const { type, settings, state, value, indeterminate, motionAttr } = defineProps<{
  type: 'checkbox' | 'radio'
  /** The component's props, with the provider's defaults. */
  settings: ChoiceProps
  state: ChoiceState
  value?: ChoiceValue
  indeterminate?: boolean
  motionAttr?: 'none' | 'full'
}>()
const slots = defineSlots<{
  default?: () => unknown
  sublabel?: () => unknown
  badge?: () => unknown
  description?: () => unknown
  actions?: () => unknown
}>()

const attrs = useAttrs()
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const hasLabel = computed(() => !!(slots.default || settings.label || slots.sublabel || settings.sublabel || slots.badge || settings.badge))
const hasDescription = computed(() => !!(slots.description || settings.description))
const hasText = computed(() => hasLabel.value || hasDescription.value || !!settings.error || !!slots.actions)
const describedBy = computed(() => [
  attrs['aria-describedby'],
  hasDescription.value && `${id.value}-description`,
  settings.error && `${id.value}-error`,
].filter(Boolean).join(' ') || undefined)

/**
 * `checked` is here and not a binding of its own, because Vue writes those while
 * hydrating, which would undo a click made before that.
 */
const inputAttrs = computed(() => ({
  ...attrs,
  checked: state.checked.value && !indeterminate,
}))

const recipe = useThemeRecipe({ material: choiceMaterial, normal: choiceNormal })
const ui = computed(() => recipe.value({
  type,
  variant: settings.variant,
  size: settings.size,
  controlPosition: settings.controlPosition,
  bare: !hasText.value && settings.variant !== 'card',
}))
const isCard = computed(() => settings.variant === 'card')
const radius = computed(() => settings.radius && RADIUS_CLASS[settings.radius])
const badgeSize = computed(() => settings.size === 'lg'
  ? 'md'
  : 'sm')

const nested = computed<ComponentDefaults>(() => ({
  MBadge: {
    size: badgeSize.value,
    ui: {
      root: ui.value.badge(),
    },
  },
  MButton: { size: 'sm', variant: 'text' },
}))
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[state.invalid.value ? 'error' : settings.color ?? 'primary'], isCard && radius, isCard && surfaceClass(settings), settings.ui?.root, settings.class] })"
    :data-state="indeterminate ? 'indeterminate' : state.checked.value ? 'checked' : 'unchecked'"
    :data-disabled="state.disabled.value ? '' : undefined"
    :data-invalid="state.invalid.value ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <input
      v-bind="inputAttrs"
      :id="id"
      :ref="state.setInput"
      :type="type"
      :name="state.name.value"
      :value="value"
      :disabled="state.disabled.value"
      :required="state.required.value"
      :aria-invalid="state.invalid.value ? 'true' : undefined"
      :aria-describedby="describedBy"
      :data-indeterminate="indeterminate ? '' : undefined"
      data-mz-host
      :class="ui.input({ class: settings.ui?.input })"
      @change="state.onChange"
    >
    <span v-if="isCard" class="pointer-events-none absolute inset-0 rounded-[inherit]"><MRipple /></span>

    <span aria-hidden="true" :class="ui.control({ class: [!isCard && type === 'checkbox' && radius, settings.ui?.control] })">
      <MRipple v-if="!isCard" :class="ui.ripple()" />
      <svg viewBox="0 0 18 18" fill="none" :class="ui.mark({ class: settings.ui?.mark })">
        <template v-if="type === 'checkbox'">
          <path
            d="m4.25 9.25 3.25 3.25 6.25-6.5"
            pathLength="1"
            stroke="currentColor"
            stroke-width="2"
            class="opacity-(--mz-checked,0) transition-[stroke-dashoffset,opacity] motion-150 ease-standard [stroke-dasharray:1] [stroke-dashoffset:calc(1-var(--mz-checked,0))]"
          />
          <path
            d="M4.5 9h9"
            pathLength="1"
            stroke="currentColor"
            stroke-width="2"
            class="opacity-(--mz-mixed,0) transition-[stroke-dashoffset,opacity] motion-150 ease-standard [stroke-dasharray:1] [stroke-dashoffset:calc(1-var(--mz-mixed,0))]"
          />
        </template>
        <circle v-else cx="9" cy="9" r="4.5" fill="currentColor" />
      </svg>
    </span>

    <MIcon v-if="settings.icon" :name="settings.icon" :class="ui.icon({ class: settings.ui?.icon })" />

    <div v-if="hasText" :class="ui.text({ class: settings.ui?.text })">
      <label v-if="hasLabel" :for="id" :class="ui.label({ class: settings.ui?.label })">
        <slot>{{ settings.label }}</slot>
        <span v-if="settings.required" aria-hidden="true" class="text-error">*</span>
        <!-- Spaces, or the name is read as one word. -->
        {{ ' ' }}
        <span v-if="$slots.sublabel || settings.sublabel" :class="ui.sublabel({ class: settings.ui?.sublabel })">
          <slot name="sublabel">{{ settings.sublabel }}</slot>
        </span>
        {{ ' ' }}
        <MProvider v-if="$slots.badge" as="span" local :defaults="nested">
          <slot name="badge" />
        </MProvider>
        <MBadge v-else-if="settings.badge" :size="badgeSize" :color="settings.color" :class="ui.badge({ class: settings.ui?.badge })">{{ settings.badge }}</MBadge>
      </label>
      <div v-if="hasDescription" :id="`${id}-description`" :class="ui.description({ class: settings.ui?.description })">
        <slot name="description">
          {{ settings.description }}
        </slot>
      </div>
      <div v-if="settings.error" :id="`${id}-error`" :class="ui.error({ class: settings.ui?.error })">
        <MIcon name="error" />
        <span>{{ settings.error }}</span>
      </div>
      <div v-if="$slots.actions" :class="ui.actions({ class: settings.ui?.actions })">
        <MProvider local :defaults="nested">
          <slot name="actions" />
        </MProvider>
      </div>
    </div>
  </div>
</template>
