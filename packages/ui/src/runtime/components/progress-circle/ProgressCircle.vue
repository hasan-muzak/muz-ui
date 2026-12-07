<script setup lang="ts">
import type { ProgressCircleProps } from './progress-circle'
import { computed, useAttrs } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useProgress } from '../../internal/useProgress'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import { CIRCLE_SIZE } from './progress-circle'
import { progressCircleMaterial } from './progress-circle.material'
import { progressCircleNormal } from './progress-circle.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProgressCircleProps>(), {
  max: 100,
  color: 'primary',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** What is in the middle. Receives the `text` of the value, and the `fraction` from 0 to 1. */
  default?: (props: { text: string | undefined, fraction: number | undefined }) => unknown
}>()

const props = useDefaults(_props, 'MProgressCircle')
const attrs = useAttrs()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const { fraction, text, aria } = useProgress(props)
const recipe = useThemeRecipe({ material: progressCircleMaterial, normal: progressCircleNormal })
const isUnknown = computed(() => fraction.value === undefined)
/** A circle that stands still would look like a value. */
const isStill = computed(() => isUnknown.value && animationDisabled.value)
const ui = computed(() => recipe.value({ unknown: isUnknown.value && !isStill.value }))

const size = computed(() => typeof props.size === 'number'
  ? Math.max(1, props.size)
  : CIRCLE_SIZE[props.size ?? 'md'])
const thickness = computed(() => Math.min(size.value / 2, props.thickness ?? Math.max(2, Math.round(size.value / 12))))
const radius = computed(() => (size.value - thickness.value) / 2)
/** Length of the spinner's circle, which its animation is made for. */
const SPINNER = 59.69
</script>

<template>
  <span
    v-bind="{ ...aria, ...attrs }"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.root, props.class] })"
    :style="[
      { '--mz-circle': toLength(size), '--mz-w': thickness, '--mz-c': 2 * Math.PI * radius, '--mz-progress': isStill ? 0 : fraction },
      attrs.style as string,
    ]"
    :data-mz-motion="motionAttr"
  >
    <svg aria-hidden="true" :viewBox="`0 0 ${size} ${size}`" :class="ui.svg({ class: props.ui?.svg })">
      <circle v-if="!props.hideTrack" :cx="size / 2" :cy="size / 2" :r="radius" :stroke-width="thickness" :class="ui.track({ class: props.ui?.track })" />
      <circle
        v-if="!isStill"
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        :stroke-width="thickness"
        :pathLength="isUnknown ? SPINNER : undefined"
        :class="ui.bar({ class: props.ui?.bar })"
      />
    </svg>
    <span v-if="$slots.default || (props.showValue && text)" :class="ui.content({ class: props.ui?.content })">
      <slot :text="text" :fraction="fraction">{{ text }}</slot>
    </span>
    <MIcon v-else-if="isStill" name="hourglass_top" :size="size / 2" :class="ui.icon({ class: props.ui?.icon })" />
  </span>
</template>
