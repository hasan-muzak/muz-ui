<script setup lang="ts">
import type { SpinnerSlots } from '../../internal/spinner'
import type { BadgeSlots } from '../badge/badge'
import type { RippleSlots } from '../ripple/ripple'
import type { TabProps, TabSlots } from './tabs'
import { TabsTrigger } from 'reka-ui'
import { computed, onMounted, useAttrs } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Spinner from '../../internal/Spinner.vue'
import { useLink } from '../../internal/useLink'
import { RADIUS_CLASS, RADIUS_START_CLASS, RADIUS_TOP_CLASS } from '../../utils/radius'
import { forwardUi, mergeUi } from '../../utils/ui'
import MBadge from '../badge/Badge.vue'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { useTabs } from './context'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TabProps>(), { disableAnimation: undefined })
const slots = defineSlots<{
  /** Text. Replaces `label`. */
  default?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
  /** Replaces the badge. */
  badge?: () => unknown
}>()

const props = useDefaults(_props, 'MTab')
const attrs = useAttrs()
const { motionAttr } = useMotionSetting(props)
const { props: root, ui, still: rootStill, nav, selected, offer } = useTabs('MTab')
const still = computed(() => props.disableAnimation ?? rootStill.value)

onMounted(() => {
  if (props.value !== undefined && !props.disabled)
    offer(props.value)
})

const link = useLink(props)
const active = computed(() => !!props.active || (props.value !== undefined && selected.value === props.value))
const tag = computed(() => {
  if (!nav.value)
    return TabsTrigger
  return props.disabled
    ? 'a'
    : props.as ?? link.value?.is ?? 'a'
})
const bound = computed(() => nav.value
  ? {
      ...attrs,
      ...(props.disabled
        ? { 'aria-disabled': 'true', 'data-disabled': '' }
        : link.value?.attrs),
      // A router link sets its own.
      ...(active.value
        ? { 'aria-current': 'page' }
        : {}),
    }
  : {
      ...attrs,
      value: props.value ?? '',
      disabled: !!props.disabled,
    })

/** The mark is the whole tab, and slides. A state layer would be a second box under it. */
const isBox = computed(() => root.variant === 'tonal' || root.variant === 'segmented')
const radius = computed(() => {
  if (!root.radius)
    return undefined
  if (isBox.value)
    return RADIUS_CLASS[root.radius]
  return root.orientation === 'vertical'
    ? RADIUS_START_CLASS[root.radius]
    : RADIUS_TOP_CLASS[root.radius]
})

/** Classes from the tabs' `ui`, then the tab's own. */
const part = (name: keyof TabSlots) => [root.ui?.[name], props.ui?.[name]]
/** The badge's own parts, from the tabs and then this tab. Its root is this one's `badge` box. */
const badgeUi = computed(() => {
  const merged = mergeUi(forwardUi<BadgeSlots>(root.ui, 'badge'), forwardUi<BadgeSlots>(props.ui, 'badge'))
  return merged && { ...merged, root: undefined }
})
/** The spinner's parts; its root is this one's `spinner`, given as its class. */
const spinnerUi = computed(() => {
  const merged = mergeUi(forwardUi<SpinnerSlots>(root.ui, 'spinner'), forwardUi<SpinnerSlots>(props.ui, 'spinner'))
  return merged && { ...merged, root: undefined }
})
/** The ripple's parts: `ripple` is its root, `rippleWave` the wave. */
const rippleUi = computed(() => mergeUi(forwardUi<RippleSlots>(root.ui, 'ripple'), forwardUi<RippleSlots>(props.ui, 'ripple')))
const hasIcon = computed(() => !!(slots.icon || props.icon || props.loading))
const hasLabel = computed(() => !!(slots.default || props.label))
const hasBadge = computed(() => !!slots.badge || props.badge !== undefined)
</script>

<template>
  <component
    :is="tag"
    v-bind="bound"
    :class="ui.tab({ class: [radius, ...part('tab'), props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
    data-mz-tab
  >
    <MRipple v-if="!props.disabled && !isBox && !root.plain" :disable-animation="still" :ui="rippleUi" />
    <span :class="ui.content({ class: part('content') })">
      <span v-if="hasIcon" :class="ui.icon({ class: part('icon') })">
        <Spinner v-if="props.loading" :still="still" :class="ui.spinner({ class: part('spinner') })" :ui="spinnerUi" />
        <slot v-else name="icon"><MIcon :name="props.icon!" :class="ui.iconSymbol({ class: part('iconSymbol') })" /></slot>
      </span>
      <span v-if="hasLabel" :class="ui.label({ class: part('label') })"><slot>{{ props.label }}</slot></span>
      <span v-if="hasBadge" :class="ui.badge({ class: part('badge') })">
        <slot name="badge"><MBadge size="sm" :color="active ? root.color : 'neutral'" :label="String(props.badge)" :ui="badgeUi" /></slot>
      </span>
      <span aria-hidden="true" data-mz-indicator :class="ui.indicator({ class: part('indicator') })" />
    </span>
  </component>
</template>
