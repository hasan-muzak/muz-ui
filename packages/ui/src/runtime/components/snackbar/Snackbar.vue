<script setup lang="ts">
import type { ComponentDefaults, TokenOverrides } from '../../config'
import type { SpinnerSlots } from '../../internal/spinner'
import type { ButtonSlots } from '../button/button'
import type { RippleSlots } from '../ripple/ripple'
import type { SnackbarAction, SnackbarProps } from './snackbar'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import { ALERT_ICONS } from '../alert/alert'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
import { snackbarMaterial } from './snackbar.material'
import { snackbarNormal } from './snackbar.normal'

// `icon: undefined` stops Vue from casting an absent prop to `false`, which means "no icon".
const _props = withDefaults(defineProps<SnackbarProps>(), {
  variant: 'inverse',
  size: 'md',
  icon: undefined,
  closeLabel: 'Dismiss',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The close button or an action was pressed. */
  close: [reason: 'dismiss' | 'action']
}>()
defineSlots<{
  /** Text with markup. Replaces `title`. */
  default?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
  /** Buttons. They default to a size and colour that fit the snackbar. Replaces `action`. */
  actions?: () => unknown
}>()

const props = useDefaults(_props, 'MSnackbar')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const recipe = useThemeRecipe({ material: snackbarMaterial, normal: snackbarNormal })
const actionUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'action'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(props.ui, 'spinner'))
const closeRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'closeRipple'))
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  colored: !!props.color,
}))

const color = computed(() => props.color ?? 'primary')
const iconName = computed(() => {
  if (props.icon === false)
    return undefined
  // Only a status has an icon of its own.
  return props.icon || (['info', 'success', 'warning', 'error'].includes(color.value)
    ? ALERT_ICONS[color.value]
    : undefined)
})
const actions = computed<SnackbarAction[]>(() => props.action
  ? [props.action].flat()
  : [])

/** The accent on a bar where the family's own would be hard to read. */
const accent = computed(() => {
  if (props.variant === 'filled')
    return 'var(--mz-on-tone)'
  if (props.variant === 'tonal')
    return 'var(--mz-on-tone-container)'
  if (props.variant === 'elevated')
    return undefined
  // A container is light where the page is light, and the bar dark.
  return props.color
    ? 'var(--mz-tone-container)'
    : 'var(--mz-color-inverse-primary)'
})
const tokens = computed<TokenOverrides | undefined>(() => accent.value
  ? { 'color-primary': accent.value, 'focus-ring-color': accent.value }
  : undefined)
/** The button that fits a line: as tall as the icon beside it. */
const BUTTON_SIZE = {
  xs: 'xs',
  sm: 'xs',
  md: 'xs',
  lg: 'sm',
  xl: 'md',
} as const
const defaults = computed<ComponentDefaults>(() => ({
  MButton: {
    size: BUTTON_SIZE[props.size],
    variant: 'text',
    color: accent.value
      ? 'primary'
      : color.value,
  },
}))

function press(action: SnackbarAction, event: MouseEvent): void {
  action.onClick?.(event)
  if (!event.defaultPrevented)
    emit('close', 'action')
}
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[color], props.radius && RADIUS_CLASS[props.radius], surfaceClass(props, { line: props.variant === 'elevated' ? 'border-outline-variant' : 'border-current/20', noLine: 'border-transparent' }), props.ui?.root, props.class] })"
    :data-variant="props.variant"
    :data-color="props.color"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :defaults="defaults" :tokens="tokens" :disable-animation="props.disableAnimation">
      <div v-if="$slots.icon || props.loading || iconName" :class="ui.icon({ class: props.ui?.icon })">
        <Spinner v-if="props.loading" :still="animationDisabled" :ui="spinnerUi" />
        <slot v-else name="icon">
          <MIcon :name="iconName!" :class="ui.iconSymbol({ class: props.ui?.iconSymbol })" />
        </slot>
      </div>

      <div :class="ui.body({ class: props.ui?.body })">
        <div :class="ui.content({ class: props.ui?.content })">
          <div v-if="$slots.default || props.title" :class="ui.title({ class: [($slots.description || props.description) && 'font-medium', props.ui?.title] })">
            <slot>{{ props.title }}</slot>
          </div>
          <div v-if="$slots.description || props.description" :class="ui.description({ class: props.ui?.description })">
            <slot name="description">
              {{ props.description }}
            </slot>
          </div>
        </div>
        <div v-if="$slots.actions || actions.length" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions">
            <MButton v-for="{ label, onClick, ...button } in actions" :key="label" v-bind="button" :ui="actionUi" @click="press({ label, onClick }, $event)">
              {{ label }}
            </MButton>
          </slot>
        </div>
      </div>

      <button v-if="props.closable" type="button" :aria-label="props.closeLabel" :class="ui.close({ class: props.ui?.close })" @click="emit('close', 'dismiss')">
        <MRipple :ui="closeRippleUi" />
        <MIcon name="close" :class="ui.closeIcon({ class: props.ui?.closeIcon })" />
      </button>
    </MProvider>
  </div>
</template>
