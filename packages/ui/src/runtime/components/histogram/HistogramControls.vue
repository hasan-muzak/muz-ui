<script setup lang="ts">
import type { HistogramControlsProps } from './histogram'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import MButton from '../button/Button.vue'
import { histogramMaterial } from './histogram.material'
import { histogramNormal } from './histogram.normal'

/** The histogram's buttons, for somewhere else, such as the header of the card it is in. */
const _props = withDefaults(defineProps<HistogramControlsProps>(), {
  size: 'xs',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const props = useDefaults(_props, 'MHistogramControls')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: histogramMaterial, normal: histogramNormal })
</script>

<template>
  <div :class="recipe().controls({ class: props.class })" :data-mz-motion="motionAttr">
    <MButton
      v-if="props.for && props.for.live !== undefined"
      :size="props.size"
      :variant="props.for.live ? 'tonal' : 'text'"
      :color="props.for.live ? props.for.labels.color : 'secondary'"
      :aria-pressed="props.for.live"
      :class="recipe().live()"
      @click="props.for.toggleLive()"
    >
      <template #leading>
        <span :class="recipe().liveDot({ class: props.for.live ? 'animate-skeleton-pulse' : 'opacity-50' })" />
      </template>
      {{ props.for.labels.live }}
    </MButton>
    <MButton
      :size="props.size"
      variant="text"
      color="secondary"
      icon="zoom_out"
      :aria-label="props.for?.labels.zoomOut ?? 'Zoom out'"
      :disabled="!props.for?.can.zoomOut"
      @click="props.for?.zoomOut()"
    />
    <MButton
      :size="props.size"
      variant="text"
      color="secondary"
      icon="zoom_in"
      :aria-label="props.for?.labels.zoomIn ?? 'Zoom in'"
      :disabled="!props.for?.can.zoomIn"
      @click="props.for?.zoomIn()"
    />
  </div>
</template>
