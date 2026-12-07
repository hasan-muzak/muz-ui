<script setup lang="ts">
import type { ComponentDefaults, TokenOverrides } from '../../config'
import type { RippleSlots } from '../ripple/ripple'
import type { AlertProps } from './alert'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
import { ALERT_ICONS, ALERT_ROLES } from './alert'
import { alertMaterial } from './alert.material'
import { alertNormal } from './alert.normal'

defineOptions({ inheritAttrs: false })

// `icon: undefined` stops Vue from casting an absent prop to `false`, which means "no icon".
const _props = withDefaults(defineProps<AlertProps>(), {
  variant: 'tonal',
  color: 'info',
  size: 'md',
  icon: undefined,
  closeLabel: 'Dismiss',
  layout: 'stacked',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to close the alert. Call `event.preventDefault()` to keep it open. */
  close: [event: Event]
  /** The alert has finished its exit animation and left the page. */
  closed: []
}>()
defineSlots<{
  /** Message with markup. Replaces `description`. */
  default?: () => unknown
  /** Replaces the title text. */
  title?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
  /** Buttons. They default to a size and colour that fit the alert. Receives `close`. */
  actions?: (props: { close: () => void }) => unknown
  /** Replaces the close button. Receives `close`. */
  close?: (props: { close: () => void }) => unknown
}>()
/** Whether the alert is shown. Works without `v-model` too. */
const open = defineModel<boolean>('open', { default: true })

const props = useDefaults(_props, 'MAlert')
const closeRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'closeRipple'))
const { animationDisabled, motionAttr } = useMotionSetting(props)

const recipe = useThemeRecipe({ material: alertMaterial, normal: alertNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  layout: props.layout,
  banner: props.banner,
}))

const color = computed(() => props.color ?? 'info')
const iconName = computed(() => props.icon === false
  ? undefined
  : props.icon || ALERT_ICONS[color.value])
const role = computed(() => ALERT_ROLES[props.live ?? (color.value === 'error'
  ? 'assertive'
  : 'polite')])

/** The button size that fits each alert size. */
const ALERT_BUTTON_SIZES = {
  xs: 'xs',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
} as const

/** Buttons inside follow the alert; a prop set on the button still wins. */
const defaults = computed<ComponentDefaults>(() => ({
  MButton: {
    size: ALERT_BUTTON_SIZES[props.size],
    color: color.value,
    variant: props.layout === 'inline'
      ? 'text'
      : 'outlined',
  },
}))

/**
 * On a coloured container the alert's own accent would be invisible, so for
 * its contents the accent is remapped to the container's content colour.
 * `--mz-tone*` are resolved on the root, so this does not refer to itself.
 */
const tokens = computed<TokenOverrides | undefined>(() => {
  if (props.variant === 'filled') {
    return {
      [`color-${color.value}`]: 'var(--mz-on-tone)',
      [`color-on-${color.value}`]: 'var(--mz-tone)',
      [`color-${color.value}-container`]: 'color-mix(in srgb, var(--mz-on-tone) 16%, var(--mz-tone))',
      [`color-on-${color.value}-container`]: 'var(--mz-on-tone)',
      'color-outline-variant': 'color-mix(in srgb, var(--mz-on-tone) 50%, transparent)',
      'color-surface-container-low': 'var(--mz-tone)',
    }
  }
  if (props.variant === 'tonal')
    return { 'color-outline-variant': 'color-mix(in srgb, var(--mz-tone) 40%, transparent)' }
  return undefined
})

function close(): void {
  const request = new Event('close', { cancelable: true })
  emit('close', request)
  if (!request.defaultPrevented)
    open.value = false
}
</script>

<template>
  <!-- Height collapses through the grid row, so no measuring is needed. -->
  <Transition
    :css="!animationDisabled"
    enter-active-class="transition-[grid-template-rows,opacity,border-width,margin] motion-200 ease-standard *:overflow-hidden *:transition-[padding] *:motion-200 *:ease-standard"
    enter-from-class="my-0! grid-rows-[0fr]! border-y-0! opacity-0! *:py-0!"
    leave-active-class="pointer-events-none transition-[grid-template-rows,opacity,border-width,margin] motion-200 ease-standard *:overflow-hidden *:transition-[padding] *:motion-200 *:ease-standard"
    leave-to-class="my-0! grid-rows-[0fr]! border-y-0! opacity-0! *:py-0!"
    @after-leave="emit('closed')"
  >
    <div
      v-if="open"
      v-bind="$attrs"
      :role="role"
      :class="ui.root({ class: [TONE_CLASS[color], props.radius && RADIUS_CLASS[props.radius], surfaceClass(props, { line: 'border-tone/50', noLine: 'border-transparent' }), props.ui?.root, props.class] })"
      :data-variant="props.variant"
      :data-color="color"
      :data-mz-motion="motionAttr"
    >
      <div :class="ui.inner({ class: props.ui?.inner })">
        <MProvider local :defaults="defaults" :tokens="tokens" :disable-animation="props.disableAnimation">
          <div v-if="$slots.icon || iconName" :class="ui.icon({ class: props.ui?.icon })">
            <slot name="icon">
              <MIcon :name="iconName!" />
            </slot>
          </div>

          <div :class="ui.body({ class: props.ui?.body })">
            <div :class="ui.content({ class: props.ui?.content })">
              <div v-if="$slots.title || props.title" :class="ui.title({ class: props.ui?.title })">
                <slot name="title">
                  {{ props.title }}
                </slot>
              </div>
              <div v-if="$slots.default || props.description" :class="ui.description({ class: props.ui?.description })">
                <slot>{{ props.description }}</slot>
              </div>
            </div>
            <div v-if="$slots.actions" :class="ui.actions({ class: props.ui?.actions })">
              <slot name="actions" :close="close" />
            </div>
          </div>

          <slot name="close" :close="close">
            <button
              v-if="props.closable"
              type="button"
              :aria-label="props.closeLabel"
              :class="ui.close({ class: props.ui?.close })"
              @click="close"
            >
              <MRipple :ui="closeRippleUi" />
              <MIcon name="close" :class="ui.closeIcon({ class: props.ui?.closeIcon })" />
            </button>
          </slot>
        </MProvider>
      </div>
    </div>
  </Transition>
</template>
