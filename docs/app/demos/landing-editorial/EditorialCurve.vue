<script setup lang="ts">
/**
 * The hero's picture: a distribution drawn as a print screen of diamonds, densest and darkest
 * at its crest, with a few marked in ink. Every value comes from the position, so the server
 * and the browser draw the same picture.
 */
const COLUMNS = 46
const ROWS = 30
const STEP = 10

function noise(x: number, y: number): number {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return v - Math.floor(v)
}

interface Dot { x: number, y: number, size: number, ink: boolean, strength: number }

const dots: Dot[] = []
for (let column = 0; column < COLUMNS; column++) {
  const t = (column - COLUMNS * 0.62) / (COLUMNS * 0.14)
  const height = Math.exp(-t * t / 2) * (ROWS - 4) + 1.2
  for (let row = 0; row < height; row++) {
    const depth = row / height
    // Fewer and smaller towards the foot and the tails.
    if (noise(column, row) > 0.35 + depth * 0.75 + Math.min(height / ROWS, 0.4))
      continue
    dots.push({
      x: column * STEP + STEP / 2,
      y: (ROWS - row) * STEP,
      size: 2.2 + depth * 3.4,
      ink: noise(column * 3, row * 7) > 0.985,
      strength: 0.25 + depth * 0.75,
    })
  }
}
const base = Array.from({ length: COLUMNS }, (_, column) => ({ x: column * STEP + STEP / 2, on: Math.abs(column - COLUMNS * 0.62) < 9 && noise(column, 99) > 0.25 }))
</script>

<template>
  <svg :viewBox="`0 0 ${COLUMNS * STEP} ${ROWS * STEP + 24}`" role="img" aria-label="A distribution of outcomes, most of them near the middle" class="block h-auto">
    <g>
      <rect
        v-for="(dot, index) in dots"
        :key="index"
        :x="dot.x - dot.size / 2"
        :y="dot.y - dot.size / 2"
        :width="dot.size"
        :height="dot.size"
        :transform="`rotate(45 ${dot.x} ${dot.y})`"
        :fill-opacity="dot.ink ? 1 : dot.strength"
        fill="currentColor"
        :class="dot.ink ? 'text-on-surface' : 'text-tone'"
      />
    </g>
    <line x1="0" :x2="COLUMNS * STEP" :y1="ROWS * STEP + 8" :y2="ROWS * STEP + 8" stroke="currentColor" stroke-width="1" class="text-outline-variant" />
    <g>
      <circle v-for="dot in base.filter(dot => dot.on)" :key="dot.x" :cx="dot.x" :cy="ROWS * STEP + 17" r="1.6" fill="currentColor" class="text-on-surface-variant" />
    </g>
  </svg>
</template>
