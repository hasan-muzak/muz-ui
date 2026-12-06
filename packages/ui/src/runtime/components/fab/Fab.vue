<script setup lang="ts">
import type { FabProps } from './fab'
import { computed, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLink } from '../../internal/useLink'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { fabMaterial } from './fab.material'
import { fabNormal } from './fab.normal'

const _props = withDefaults(defineProps<FabProps>(), {
  extended: true,
  variant: 'tonal',
  color: 'primary',
  size: 'md',
  type: 'button',
  disableAnimation: undefined,
})
defineSlots<{
  /** The label, instead of `label`. */
  default?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
}>()

const props = useDefaults(_props, 'MFab')
const { motionAttr } = useMotionSetting(props)
const slots = useSlots()
const recipe = useThemeRecipe({ material: fabMaterial, normal: fabNormal })

const link = useLink(props)
/** A link that cannot be used is an anchor without an address, so that nothing navigates. */
const tag = computed(() => props.as ?? (link.value
  ? (props.disabled ? 'a' : link.value.is)
  : 'button'))
const isNativeButton = computed(() => tag.value === 'button')
const linkAttrs = computed(() => {
  if (props.disabled)
    return undefined
  return props.as
    ? { to: props.to, href: props.href }
    : link.value?.attrs
})

const hasLabel = computed(() => !!props.label || !!slots.default)
/** Folded, the label is still there for a screen reader: only its width goes. */
const folded = computed(() => hasLabel.value && !props.extended)
const hasIcon = computed(() => !!props.icon || !!slots.icon)

const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  extended: hasLabel.value && !folded.value,
  lowered: !!props.lowered,
}))
</script>

<template>
  <component
    :is="tag"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :type="isNativeButton ? props.type : undefined"
    v-bind="linkAttrs"
    :disabled="isNativeButton && props.disabled ? true : undefined"
    :aria-disabled="!isNativeButton && props.disabled ? 'true' : undefined"
    :tabindex="!isNativeButton && props.disabled ? -1 : undefined"
    :data-mz-motion="motionAttr"
    :data-disabled="props.disabled ? '' : undefined"
    :data-extended="hasLabel && !folded ? '' : undefined"
  >
    <MRipple :disable-animation="props.disableAnimation" />
    <slot name="icon">
      <MIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
    </slot>
    <span v-if="hasLabel" :class="ui.label({ class: props.ui?.label })" :data-folded="folded ? '' : undefined">
      <span class="min-w-0 overflow-hidden">
        <span :class="hasIcon ? 'block ps-(--mz-fab-gap)' : 'block ps-1'"><slot>{{ props.label }}</slot></span>
      </span>
    </span>
  </component>
</template>
