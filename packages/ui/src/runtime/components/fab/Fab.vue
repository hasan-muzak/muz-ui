<script setup lang="ts">
import type { SpinnerSlots } from '../../internal/spinner'
import type { RippleSlots } from '../ripple/ripple'
import type { FabProps } from './fab'
import { useEventListener } from '@vueuse/core'
import { computed, onMounted, ref, shallowRef, useSlots, useTemplateRef, watchEffect } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { useLink } from '../../internal/useLink'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { fabMaterial } from './fab.material'
import { fabNormal } from './fab.normal'

const _props = withDefaults(defineProps<FabProps>(), {
  extended: true,
  visible: true,
  variant: 'tonal',
  color: 'primary',
  size: 'md',
  type: 'button',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** With `scroll`: it folded or hid because the page went down (`true`), or came back (`false`). */
  scrolled: [away: boolean]
}>()
defineSlots<{
  /** The label, instead of `label`. */
  default?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
}>()

const props = useDefaults(_props, 'MFab')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const slots = useSlots()
const recipe = useThemeRecipe({ material: fabMaterial, normal: fabNormal })

const link = useLink(props)
const inactive = computed(() => props.disabled || props.loading)
/** A link that cannot be used is an anchor without an address, so that nothing navigates. */
const tag = computed(() => props.as ?? (link.value
  ? (inactive.value ? 'a' : link.value.is)
  : 'button'))
const isNativeButton = computed(() => tag.value === 'button')
const linkAttrs = computed(() => {
  if (inactive.value)
    return undefined
  return props.as
    ? { to: props.to, href: props.href }
    : link.value?.attrs
})

// ── Scroll ────────────────────────────────────────────────────────────────────────────────

const root = useTemplateRef<{ $el: HTMLElement } | HTMLElement>('root')
/** Gone down the page, so it is folded or hidden. Always false on the server and before mounting. */
const away = ref(false)
const scroller = shallowRef<HTMLElement | Window>()
/** The nearest box that scrolls, or the window. */
function findScroller(element: HTMLElement | null): HTMLElement | Window {
  for (let parent = element?.parentElement; parent; parent = parent.parentElement) {
    if (/auto|scroll|overlay/.test(getComputedStyle(parent).overflowY))
      return parent
  }
  return window
}
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
// Again when the target changes, such as a template ref that arrives after the FAB.
watchEffect(() => {
  if (!mounted.value || !props.scroll) {
    scroller.value = undefined
    return
  }
  const element = root.value && ('$el' in root.value
    ? root.value.$el
    : root.value)
  scroller.value = typeof props.scrollTarget === 'string'
    ? document.querySelector<HTMLElement>(props.scrollTarget) ?? window
    : props.scrollTarget ?? findScroller(element as HTMLElement)
})
/** A few pixels either way are not a direction. */
const SLACK = 4
let last = 0
useEventListener(scroller, 'scroll', () => {
  const target = scroller.value!
  const y = target instanceof Window
    ? target.scrollY
    : target.scrollTop
  let next = away.value
  if (y < 16)
    next = false
  else if (y - last > SLACK)
    next = true
  else if (last - y > SLACK)
    next = false
  if (Math.abs(y - last) > SLACK || y < 16)
    last = y
  if (next !== away.value) {
    away.value = next
    emit('scrolled', next)
  }
}, { passive: true })
const isVisible = computed(() => props.visible && !(props.scroll === 'hide' && away.value))

const hasLabel = computed(() => !!props.label || !!slots.default)
/** Folded, the label is still there for a screen reader: only its width goes. */
const folded = computed(() => hasLabel.value && (!props.extended || (props.scroll === 'fold' && away.value)))
const hasIcon = computed(() => !!props.icon || !!slots.icon || !!props.loading)

const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  iconed: hasIcon.value,
  extended: hasLabel.value && !folded.value,
  elevation: props.elevation ?? (props.lowered ? 1 : 3),
  placed: props.position
    ? (props.absolute ? 'absolute' : 'fixed')
    : undefined,
  position: props.position,
  hidden: !isVisible.value,
  loading: props.loading,
}))
const rippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'ripple'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(props.ui, 'spinner'))
</script>

<template>
  <component
    :is="tag"
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :type="isNativeButton ? props.type : undefined"
    v-bind="linkAttrs"
    :disabled="isNativeButton && inactive ? true : undefined"
    :aria-disabled="!isNativeButton && inactive ? 'true' : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :tabindex="!isNativeButton && inactive ? -1 : undefined"
    :inert="!isVisible || undefined"
    :data-mz-motion="motionAttr"
    :data-disabled="props.disabled ? '' : undefined"
    :data-loading="props.loading ? '' : undefined"
    :data-hidden="!isVisible ? '' : undefined"
    :data-extended="hasLabel && !folded ? '' : undefined"
  >
    <MRipple :disable-animation="props.disableAnimation" :ui="rippleUi" />
    <Spinner v-if="props.loading" :still="animationDisabled" :class="ui.icon({ class: props.ui?.icon })" :ui="spinnerUi" />
    <slot v-else name="icon">
      <MIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
    </slot>
    <span v-if="hasLabel" :class="ui.label({ class: props.ui?.label })" :data-folded="folded ? '' : undefined">
      <span :class="ui.labelClip({ class: props.ui?.labelClip })">
        <span :class="ui.labelText({ class: props.ui?.labelText })"><slot>{{ props.label }}</slot></span>
      </span>
    </span>
  </component>
</template>
