<script setup lang="ts">
import type { SkeletonProps } from './skeleton'
import { computed, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { skeletonMaterial } from './skeleton.material'
import { skeletonNormal } from './skeleton.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SkeletonProps>(), {
  shape: 'text',
  lines: 1,
  animation: 'none',
  loading: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** What is loading. It gives the skeleton its size, and takes its place when `loading` is `false`. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MSkeleton')
const slots = useSlots()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: skeletonMaterial, normal: skeletonNormal })
/** A block over something is a box, also when it covers text. */
const shape = computed(() => slots.default && props.shape === 'text'
  ? 'box'
  : props.shape)
const ui = computed(() => recipe.value({
  shape: shape.value,
  covers: !!slots.default,
  animation: animationDisabled.value
    ? 'none'
    : props.animation,
}))
const count = computed(() => shape.value === 'text'
  ? Math.max(1, Math.floor(props.lines ?? 1))
  : 1)
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])
</script>

<template>
  <slot v-if="$slots.default && props.loading === false" />
  <span
    v-else
    v-bind="$attrs"
    :aria-hidden="props.label ? undefined : 'true'"
    :role="props.label ? 'status' : undefined"
    :class="ui.root({ class: [shape !== 'text' && radius, props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
  >
    <span v-if="props.label" class="sr-only">{{ props.label }}</span>
    <span v-if="$slots.default" inert aria-hidden="true" :class="ui.content({ class: props.ui?.content })"><slot /></span>
    <span v-for="line in count" :key="line" aria-hidden="true" :class="ui.bar({ class: [shape === 'text' && radius, props.ui?.bar] })" />
  </span>
</template>
