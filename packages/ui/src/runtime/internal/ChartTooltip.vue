<script setup lang="ts">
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
  look: string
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
      :class="[props.look, glides && 'transition-transform motion-105 ease-standard-decelerate', !width && 'invisible']"
      :style="{ transform: `translate(${place.left}px, ${place.top}px)` }"
    >
      <slot />
    </div>
  </Portal>
</template>
