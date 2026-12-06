<script setup lang="ts">
import type { FeatureItem } from '@muz/ui'

const items: FeatureItem[] = [
  {
    icon: 'public',
    title: 'Every region, one endpoint',
    description: 'Requests go to the nearest healthy region. Your code never names one.',
    colSpan: 2,
    rowSpan: 2,
  },
  { icon: 'speed', title: 'p95 under 40 ms', description: 'Measured from 30 cities, every minute.' },
  {
    icon: 'lock',
    title: 'Keys stay yours',
    description: 'Bring your own key, or let us rotate them.',
    featured: true,
  },
  {
    icon: 'terminal',
    title: 'From the terminal',
    description: 'Deploy, roll back and tail logs with one CLI.',
    colSpan: 2,
  },
  { icon: 'savings', title: 'Pay for what runs', description: 'Idle services cost nothing.' },
]
const bars = [38, 62, 45, 80, 56, 92, 70, 84, 60, 96]
</script>

<template>
  <MFeatureGrid class="w-full" layout="bento" :items="items" title="Built for the busy path">
    <template #media="{ index }">
      <!-- Drawings of the product from the theme's colours, as a real page would show screenshots. -->
      <div v-if="index === 0" class="relative h-full min-h-56 overflow-clip">
        <div class="absolute inset-0 bg-[radial-gradient(var(--mz-color-outline-variant)_1px,transparent_1px)] bg-size-[0.875rem_0.875rem] mask-radial-from-30% mask-radial-to-80%" />
        <div v-for="(dot, i) in [[22, 38], [48, 30], [70, 44], [35, 64], [62, 70], [82, 26]]" :key="i" class="absolute size-3 -translate-1/2 rounded-full bg-tone ring-4 ring-tone/20" :style="{ left: `${dot[0]}%`, top: `${dot[1]}%` }" />
      </div>
      <div v-else-if="index === 1" class="flex h-full min-h-28 items-end gap-1.5 px-6 pb-6">
        <div v-for="(bar, i) in bars" :key="i" class="grow rounded-t-xs bg-tone/70" :style="{ height: `${bar}%` }" />
      </div>
      <div v-else-if="index === 3" class="mx-6 mb-6 rounded-md bg-surface-container-highest/60 p-4 font-mono text-xs/6 text-on-surface-variant">
        <div><span class="text-tone">$</span> acme deploy --prod</div>
        <div>Built in 4.2s</div>
        <div>Live at https://acme.example.com</div>
      </div>
    </template>
  </MFeatureGrid>
</template>
