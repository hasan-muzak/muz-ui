<script setup lang="ts">
import type { ChartTooltipScope } from '../components/chart/chart'
import type { ChartUi } from '../components/chart/chart.material'
import { useElementSize, useWindowSize } from '@vueuse/core'
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import Portal from './Portal.vue'

/**
 * The box beside the pointer. It is on the page and not in the chart, because a small
 * chart fills a card that cuts off what sticks out. Only for the eyes: the chart says
 * the same to a screen reader.
 */
const props = defineProps<{
  /** On the screen: where the row is, and how high the pointer. */
  x: number
  y: number
  still: boolean
  /** Classes of the `ui` prop. */
  look?: string
  ui: ChartUi
  scope: ChartTooltipScope
  swatchOf: (key: string) => Record<string, string>
  /** Keys of the series with a broken line. */
  dashed?: string[]
  /** Writes the share behind each value. */
  share?: (value: number) => string
  totalLabel?: string
}>()

const GAP = 12
const EDGE = 8
const box = useTemplateRef<HTMLElement>('box')
const { width, height } = useElementSize(box, undefined, { box: 'border-box' })
const page = useWindowSize({ includeScrollbar: false })

const place = computed(() => {
  const isBeside = props.x + GAP + width.value + EDGE <= page.width.value
  const left = isBeside
    ? props.x + GAP
    : props.x - GAP - width.value
  return {
    left: Math.round(Math.max(EDGE, Math.min(left, page.width.value - width.value - EDGE))),
    top: Math.round(Math.max(EDGE, Math.min(props.y - height.value / 2, page.height.value - height.value - EDGE))),
  }
})
/** It glides from row to row, but not from the corner of the page to the first one. */
const glides = ref(false)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => {
  glides.value = true
})))
</script>

<template>
  <Portal :animation-disabled="props.still">
    <div
      ref="box"
      aria-hidden="true"
      :class="[props.ui.tooltip({ class: ['animate-fade-in', props.look] }), glides && 'transition-transform motion-105 ease-standard-decelerate', !width && 'invisible']"
      :style="{ transform: `translate(${place.left}px, ${place.top}px)` }"
    >
      <slot>
        <div v-if="props.scope.title" :class="props.ui.tooltipTitle()">
          {{ props.scope.title }}
        </div>
        <div :class="props.ui.tooltipItems()">
          <template v-for="item in props.scope.items" :key="item.key">
            <span :class="props.ui.swatch({ class: props.dashed?.includes(item.key) && 'border-dashed' })" :style="props.swatchOf(item.key)" />
            <span :class="props.ui.tooltipName()">{{ item.name }}</span>
            <span :class="props.ui.tooltipValue()"><bdi>{{ item.text }}</bdi><template v-if="props.share && item.share !== undefined"> ({{ props.share(item.share) }})</template></span>
          </template>
          <div v-if="props.scope.total" :class="props.ui.tooltipTotal()">
            <span>{{ props.totalLabel ?? 'Total' }}</span>
            <bdi class="font-medium tabular-nums">{{ props.scope.total }}</bdi>
          </div>
        </div>
      </slot>
    </div>
  </Portal>
</template>
