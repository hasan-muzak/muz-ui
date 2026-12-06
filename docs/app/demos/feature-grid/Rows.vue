<script setup lang="ts">
import type { FeatureItem } from '@muz/ui'

const items: FeatureItem[] = [
  {
    label: 'Deploy',
    title: 'Push to ship',
    description: 'Every push builds a preview with its own address. Merge, and it is live everywhere in seconds.',
    link: { label: 'How deploys work', href: '#rows' },
  },
  {
    label: 'Observe',
    title: 'See every request',
    description: 'Logs, traces and metrics share one timeline, so the slow query and the error it caused are side by side.',
    link: { label: 'Explore observability', href: '#rows' },
  },
  { label: 'Scale', title: 'Grow without a plan', description: 'Capacity follows traffic in both directions. A launch day costs what it uses and not a server more.' },
]
</script>

<template>
  <MFeatureGrid class="w-full" layout="rows" look="plain" :items="items">
    <template #media="{ index }">
      <div class="flex size-full flex-col gap-3 rounded-xl border border-outline-variant bg-surface p-5 shadow-elevation-1">
        <div class="flex gap-1.5">
          <span v-for="i in 3" :key="i" class="size-2.5 rounded-full bg-on-surface/12" />
        </div>
        <div class="h-3 w-1/2 rounded-pill bg-tone/60" />
        <div v-for="w in [90, 72, 84, 60].slice(0, 2 + index)" :key="w" class="h-2.5 rounded-pill bg-on-surface/8" :style="{ width: `${w}%` }" />
      </div>
    </template>
  </MFeatureGrid>
</template>
