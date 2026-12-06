<script setup lang="ts">
import { useElementSize, usePreferredReducedMotion, useRafFn } from '@vueuse/core'
import { onMounted, useTemplateRef } from 'vue'
import { fakeServer } from './api'

/**
 * Anything can be the visual: here a canvas that is drawn every frame, as a shader would be.
 * It starts after mounting, so the server sends an empty canvas, and it stands still for
 * those who asked for less motion.
 */
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const { width, height } = useElementSize(canvas)
const motion = usePreferredReducedMotion()
const blobs = [
  {
    hue: 265,
    x: 0.2,
    y: 0.3,
    speed: 0.00021,
  },
  {
    hue: 190,
    x: 0.7,
    y: 0.6,
    speed: 0.00017,
  },
  {
    hue: 330,
    x: 0.5,
    y: 0.9,
    speed: 0.00013,
  },
]

function draw(time: number): void {
  const el = canvas.value
  const context = el?.getContext('2d')
  if (!el || !context)
    return
  el.width = width.value
  el.height = height.value
  context.fillStyle = 'hsl(240 10% 6%)'
  context.fillRect(0, 0, el.width, el.height)
  for (const [index, blob] of blobs.entries()) {
    const x = (blob.x + Math.sin(time * blob.speed + index) * 0.15) * el.width
    const y = (blob.y + Math.cos(time * blob.speed * 1.3 + index) * 0.15) * el.height
    const radius = Math.max(el.width, el.height) * 0.55
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `hsl(${blob.hue} 80% 60% / 0.55)`)
    gradient.addColorStop(1, 'hsl(0 0% 0% / 0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, el.width, el.height)
  }
}

const { pause, resume } = useRafFn(({ timestamp }) => draw(timestamp), { immediate: false })
onMounted(() => {
  if (motion.value === 'reduce')
    requestAnimationFrame(() => draw(0))
  else
    resume()
})
defineExpose({ pause })
</script>

<template>
  <div class="h-[44rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      layout="split"
      visual-side="start"
      app-name="Acme"
      :providers="['github', 'gitlab', 'bitbucket']"
      class="h-full min-h-0"
      @submit="fakeServer"
    >
      <template #visual>
        <canvas ref="canvas" aria-hidden="true" class="absolute inset-0 size-full" />
      </template>
      <template #aside>
        <p class="text-2xl font-medium text-on-surface">
          Your pipelines, on every push.
        </p>
      </template>
    </MAuth>
  </div>
</template>
