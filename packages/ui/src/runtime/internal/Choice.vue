<script setup lang="ts">
import type { BadgeSlots } from '../components/badge/badge'
import type { ChoiceProps, ChoiceValue } from '../components/choice/choice'
import type { RippleSlots } from '../components/ripple/ripple'
import type { SwitchTrack } from '../components/switch/switch'
import type { ComponentDefaults } from '../config'
import type { SpinnerSlots } from './spinner'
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
import { forwardUi } from '../utils/ui'
import Spinner from './Spinner.vue'

/**
 * What a checkbox, a radio button and a switch have in common: a native input over
 * everything, the control, and the text. Not exported.
 *
 * The input is on top rather than inside a `<label>`, so that a press anywhere
 * is one native click and links and buttons can still sit next to the text.
 */
defineOptions({ inheritAttrs: false })

const { type, settings, state, value, indeterminate, still, motionAttr, thumb } = defineProps<{
  type: 'checkbox' | 'radio' | 'switch'
  /** The component's props, with the provider's defaults. */
  settings: ChoiceProps
  state: ChoiceState
  value?: ChoiceValue
  indeterminate?: boolean
  /** Animations are off. */
  still?: boolean
  motionAttr?: 'none' | 'full'
  /** Only a switch: what is in it. */
  thumb?: {
    track?: SwitchTrack
    checkedIcon?: string
    uncheckedIcon?: string
    checkedText?: string
    uncheckedText?: string
  }
}>()
const slots = defineSlots<{
  default?: () => unknown
  sublabel?: () => unknown
  badge?: () => unknown
  description?: () => unknown
  actions?: () => unknown
  thumb?: () => unknown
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

// A select-all box is blocked by its group, which says so through the attribute.
const ariaDisabled = computed(() => state.busy.value
  ? 'true'
  : attrs['aria-disabled'] as 'true' | undefined)

/**
 * `checked` is here and not a binding of its own, because Vue writes those while
 * hydrating, which would undo a click made before that.
 */
const inputAttrs = computed(() => ({
  ...attrs,
  checked: state.checked.value && !indeterminate,
}))

const recipe = useThemeRecipe({ material: choiceMaterial, normal: choiceNormal })
// The badge's parts. Its root is this one's `badge`.
const badgeUi = computed(() => ({
  ...forwardUi<BadgeSlots>(settings.ui, 'badge'),
  root: undefined,
}))
/** The ripple's and spinner's parts. Where `ripple` or `spinner` is already the class of one, not again as its root. */
const rippleUi = computed(() => forwardUi<RippleSlots>(settings.ui, 'ripple'))
const rippleInnerUi = computed(() => ({ ...rippleUi.value, root: undefined }))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(settings.ui, 'spinner'))
const spinnerInnerUi = computed(() => ({ ...spinnerUi.value, root: undefined }))
const ui = computed(() => recipe.value({
  type,
  track: thumb?.track,
  variant: settings.variant,
  // A card's label is its title, also on its own.
  lone: settings.variant !== 'card' && !hasDescription.value,
  size: settings.size,
  controlSize: settings.controlSize ?? settings.size,
  controlPosition: settings.controlPosition,
  bare: !hasText.value && settings.variant !== 'card',
}))
const isCard = computed(() => settings.variant === 'card')
const radius = computed(() => settings.radius && RADIUS_CLASS[settings.radius])
/** The badge size that fits each choice size. */
const BADGE_SIZES = {
  xs: 'xs',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
} as const
const badgeSize = computed(() => BADGE_SIZES[settings.size ?? 'md'])

const nested = computed<ComponentDefaults>(() => ({
  MBadge: {
    size: badgeSize.value,
    ui: {
      root: ui.value.badge(),
    },
  },
  MButton: { size: 'xs', variant: 'text' },
}))
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[state.invalid.value ? 'error' : settings.color ?? 'primary'], isCard && radius, isCard && surfaceClass(settings), settings.ui?.root, settings.class] })"
    :data-state="indeterminate ? 'indeterminate' : state.checked.value ? 'checked' : 'unchecked'"
    :data-disabled="state.disabled.value ? '' : undefined"
    :data-loading="state.loading.value ? '' : undefined"
    :data-invalid="state.invalid.value ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <input
      v-bind="inputAttrs"
      :id="id"
      :ref="state.setInput"
      :type="type === 'switch' ? 'checkbox' : type"
      :role="type === 'switch' ? 'switch' : undefined"
      :name="state.name.value"
      :value="value"
      :disabled="state.disabled.value"
      :required="state.required.value"
      :aria-disabled="ariaDisabled"
      :aria-busy="state.loading.value ? 'true' : undefined"
      :aria-invalid="state.invalid.value ? 'true' : undefined"
      :aria-describedby="describedBy"
      :data-indeterminate="indeterminate ? '' : undefined"
      :data-disabled="state.disabled.value || state.busy.value ? '' : undefined"
      :data-loading="state.loading.value ? '' : undefined"
      data-mz-host
      :class="ui.input({ class: settings.ui?.input })"
      @change="state.onChange"
      @click="state.onClick"
      @keydown="state.onKeydown"
    >
    <span v-if="isCard" data-mz-control :class="ui.cardRipple({ class: settings.ui?.cardRipple })"><MRipple :ui="rippleUi" /></span>

    <span aria-hidden="true" data-mz-control :class="ui.control({ class: [!isCard && type !== 'radio' && radius, settings.ui?.control] })">
      <template v-if="type === 'switch'">
        <span v-if="thumb?.track !== 'thin' && (thumb?.checkedText || thumb?.uncheckedText)" :class="ui.track({ class: settings.ui?.track })">
          <span :class="[ui.trackText({ class: settings.ui?.trackText }), ui.checkedText({ class: settings.ui?.checkedText })]">{{ thumb.checkedText }}</span>
          <span :class="[ui.trackText({ class: settings.ui?.trackText }), ui.uncheckedText({ class: settings.ui?.uncheckedText })]">{{ thumb.uncheckedText }}</span>
        </span>
        <span :class="ui.rail({ class: settings.ui?.rail })">
          <span :class="ui.socket({ class: settings.ui?.socket })">
            <!-- Not on an inset track, which it would cover by half. -->
            <MRipple v-if="thumb?.track === 'thin' && !isCard" :class="ui.ripple({ class: settings.ui?.ripple })" :ui="rippleInnerUi" />
            <span :class="ui.thumb({ class: settings.ui?.thumb })">
              <Spinner v-if="state.loading.value" :still="still" :ui="spinnerUi" />
              <slot v-else name="thumb">
                <MIcon v-if="thumb?.checkedIcon" :name="thumb.checkedIcon" :class="ui.checkedIcon({ class: settings.ui?.checkedIcon })" />
                <MIcon v-if="thumb?.uncheckedIcon" :name="thumb.uncheckedIcon" :class="ui.uncheckedIcon({ class: settings.ui?.uncheckedIcon })" />
              </slot>
            </span>
          </span>
        </span>
      </template>
      <MRipple v-else-if="!isCard" :class="ui.ripple({ class: settings.ui?.ripple })" :ui="rippleInnerUi" />
      <span v-if="state.loading.value && type !== 'switch'" :class="ui.spinner({ class: settings.ui?.spinner })">
        <Spinner track :still="still" :ui="spinnerInnerUi" />
      </span>
      <svg v-if="type !== 'switch'" viewBox="0 0 18 18" fill="none" :class="ui.mark({ class: settings.ui?.mark })">
        <template v-if="type === 'checkbox'">
          <path
            d="m4.25 9.25 3.25 3.25 6.25-6.5"
            pathLength="1"
            stroke="currentColor"
            stroke-width="2"
            :class="ui.check({ class: settings.ui?.check })"
          />
          <path
            d="M4.5 9h9"
            pathLength="1"
            stroke="currentColor"
            stroke-width="2"
            :class="ui.dash({ class: settings.ui?.dash })"
          />
        </template>
        <circle v-else cx="9" cy="9" r="4.5" fill="currentColor" />
      </svg>
    </span>

    <MIcon v-if="settings.icon" :name="settings.icon" :class="ui.icon({ class: settings.ui?.icon })" />

    <div v-if="hasText" :class="ui.text({ class: settings.ui?.text })">
      <label v-if="hasLabel" :for="id" :class="ui.label({ class: settings.ui?.label })">
        <slot>{{ settings.label }}</slot>
        <span v-if="settings.required" aria-hidden="true" :class="ui.required({ class: settings.ui?.required })"> *</span>
        <!-- Spaces, or the name is read as one word. -->
        {{ ' ' }}
        <span v-if="$slots.sublabel || settings.sublabel" :class="ui.sublabel({ class: settings.ui?.sublabel })">
          <slot name="sublabel">{{ settings.sublabel }}</slot>
        </span>
        {{ ' ' }}
        <MProvider v-if="$slots.badge" as="span" local :defaults="nested">
          <slot name="badge" />
        </MProvider>
        <MBadge v-else-if="settings.badge" :size="badgeSize" :color="settings.color" :class="ui.badge({ class: settings.ui?.badge })" :ui="badgeUi">{{ settings.badge }}</MBadge>
      </label>
      <div v-if="hasDescription" :id="`${id}-description`" :class="ui.description({ class: settings.ui?.description })">
        <slot name="description">
          {{ settings.description }}
        </slot>
      </div>
      <div v-if="settings.error" :id="`${id}-error`" :class="ui.error({ class: settings.ui?.error })">
        <MIcon name="error" :class="ui.errorIcon({ class: settings.ui?.errorIcon })" />
        <span :class="ui.errorText({ class: settings.ui?.errorText })">{{ settings.error }}</span>
      </div>
      <div v-if="$slots.actions" :class="ui.actions({ class: settings.ui?.actions })">
        <MProvider local :defaults="nested">
          <slot name="actions" />
        </MProvider>
      </div>
    </div>
  </div>
</template>
