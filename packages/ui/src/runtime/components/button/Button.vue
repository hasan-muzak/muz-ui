<script setup lang="ts">
import type { ButtonProps } from './button'
import { computed, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { buttonMaterial } from './button.material'
import { buttonNormal } from './button.normal'

const _props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'filled',
  color: 'primary',
  size: 'md',
  type: 'button',
  disableAnimation: undefined,
})
defineSlots<{
  /** Label. */
  default?: () => unknown
  /** Replaces the leading icon. */
  leading?: () => unknown
  /** Replaces the trailing icon. */
  trailing?: () => unknown
}>()

const props = useDefaults(_props, 'MButton')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const slots = useSlots()
const recipe = useThemeRecipe({ material: buttonMaterial, normal: buttonNormal })

const tag = computed(() => props.as ?? (props.href ? 'a' : 'button'))
const isNativeButton = computed(() => tag.value === 'button')
const inactive = computed(() => props.disabled || props.loading)

const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  iconOnly: !props.block && !slots.default && !slots.leading && !slots.trailing && !(props.icon && props.trailingIcon),
  block: props.block,
  loading: props.loading,
}))
</script>

<template>
  <component
    :is="tag"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :type="isNativeButton ? props.type : undefined"
    :href="!inactive ? props.href : undefined"
    :disabled="isNativeButton && inactive ? true : undefined"
    :aria-disabled="!isNativeButton && inactive ? 'true' : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :tabindex="!isNativeButton && inactive ? -1 : undefined"
    :data-mz-motion="motionAttr"
    :data-disabled="props.disabled ? '' : undefined"
    :data-loading="props.loading ? '' : undefined"
  >
    <MRipple :disable-animation="props.disableAnimation" />
    <slot name="leading">
      <Spinner v-if="props.loading" :still="animationDisabled" :class="ui.icon({ class: props.ui?.icon })" />
      <MIcon v-else-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
    </slot>
    <span v-if="$slots.default" :class="ui.label({ class: props.ui?.label })"><slot /></span>
    <slot name="trailing">
      <MIcon v-if="props.trailingIcon" :name="props.trailingIcon" :class="ui.icon({ class: props.ui?.icon })" />
    </slot>
  </component>
</template>
