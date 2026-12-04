<script setup lang="ts">
import type { BadgeProps } from './badge'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import { badgeMaterial } from './badge.material'
import { badgeNormal } from './badge.normal'

const _props = withDefaults(defineProps<BadgeProps>(), {
  variant: 'tonal',
  color: 'primary',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** Text. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MBadge')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: badgeMaterial, normal: badgeNormal })
const ui = computed(() => recipe.value({ variant: props.variant, size: props.size }))
</script>

<template>
  <span
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :data-variant="props.variant"
    :data-mz-motion="motionAttr"
  >
    <span v-if="props.dot" aria-hidden="true" :class="ui.dot({ class: props.ui?.dot })" />
    <MIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
    <span v-if="$slots.default || props.label" :class="ui.label({ class: props.ui?.label })"><slot>{{ props.label }}</slot></span>
  </span>
</template>
