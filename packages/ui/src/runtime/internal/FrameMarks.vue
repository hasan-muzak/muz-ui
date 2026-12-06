<script setup lang="ts">
import type { LandingMark } from '../components/landing-frame/landing-frame'
import { useResizeObserver } from '@vueuse/core'
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import { LANDING_FRAME } from '../components/landing-frame/landing-frame'

/**
 * Small marks where the lines between the cells of a grid cross, as the frame draws them where
 * its rails meet. Measured after mounting, as only the browser knows where a cell that spans
 * rows or a wrapped row ends; the server sends the lines without marks. Goes beside the grid,
 * in a box of the same size, because the grid clips the lines at its edge and would cut the
 * marks on it in half. The marks are the frame's (`frame-mark-*`, the page's kind, a hollow
 * square without one), so a crossing in a block and one on the rails look the same.
 */
const props = defineProps<{
  target?: HTMLElement | null
  /** Also where a line between cells meets the edge, but not the four corners: the frame has those. */
  edges?: boolean
  /** Anything that changes the cells, such as their number. */
  version?: unknown
}>()

const points = ref<{ x: number, y: number }[]>([])

const MARK_CLASS: Record<Exclude<LandingMark, 'none'>, string> = {
  plus: 'frame-mark-plus',
  square: 'frame-mark-square',
  dot: 'frame-mark-dot',
  circle: 'frame-mark-circle',
  diamond: 'frame-mark-diamond',
}
const frame = inject(LANDING_FRAME, undefined)
const mark = computed(() => frame?.mark.value ?? 'square')

function measure(): void {
  const grid = props.target
  if (!grid)
    return
  const box = grid.getBoundingClientRect()
  const width = Math.round(box.width)
  const height = Math.round(box.height)
  const found = new Map<string, { x: number, y: number }>()
  for (const child of grid.children) {
    // A cell may be in an element without a box of its own (`display: contents`).
    const cell = child.getBoundingClientRect().width || !child.firstElementChild
      ? child
      : child.firstElementChild
    const rect = cell.getBoundingClientRect()
    if (!rect.width || !rect.height)
      continue
    const xs = [rect.left - box.left, rect.right - box.left]
    const ys = [rect.top - box.top, rect.bottom - box.top]
    for (const rawX of xs) {
      for (const rawY of ys) {
        const x = Math.round(rawX)
        const y = Math.round(rawY)
        const onX = x <= 0 || x >= width
        const onY = y <= 0 || y >= height
        if ((onX && onY) || ((onX || onY) && !props.edges))
          continue
        // Placed where the cell's edge is, fraction and all: rows of `auto` height end between
        // pixels, and a mark at the rounded place was snapped a pixel off the line.
        found.set(`${x}:${y}`, { x: rawX, y: rawY })
      }
    }
  }
  points.value = [
    ...found.values(),
  ]
}

onMounted(measure)
useResizeObserver(() => props.target, () => measure())
watch(() => props.version, () => nextTick(measure))
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 z-1" data-mz-frame-marks>
    <!-- At the corner of the crossing pixel; the utility's negative margin centres it on the line. -->
    <template v-if="mark !== 'none'">
      <span
        v-for="point in points"
        :key="`${point.x}:${point.y}`"
        class="absolute" :class="[MARK_CLASS[mark]]"
        :style="{ left: `${point.x}px`, top: `${point.y}px` }"
      />
    </template>
  </div>
</template>
