<script setup lang="ts">
import { useResizeObserver } from '@vueuse/core'
import { nextTick, onMounted, ref, watch } from 'vue'

/**
 * Small marks where the lines between the cells of a grid cross, as the frame draws them where
 * its rails meet. Measured after mounting, as only the browser knows where a cell that spans
 * rows or a wrapped row ends; the server sends the lines without marks. Goes beside the grid,
 * in a box of the same size, because the grid clips the lines at its edge and would cut the
 * marks on it in half.
 */
const props = defineProps<{
  target?: HTMLElement | null
  /** Also where a line between cells meets the edge, but not the four corners: the frame has those. */
  edges?: boolean
  /** Anything that changes the cells, such as their number. */
  version?: unknown
}>()

const points = ref<{ x: number, y: number }[]>([])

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
        found.set(`${x}:${y}`, { x, y })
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
    <span
      v-for="point in points"
      :key="`${point.x}:${point.y}`"
      class="absolute size-[0.5rem] -translate-1/2 border border-(--mz-frame-mark,var(--mz-color-outline)) bg-(--mz-card-bg,var(--mz-color-background))"
      :style="{ left: `${point.x}px`, top: `${point.y}px` }"
    />
  </div>
</template>
