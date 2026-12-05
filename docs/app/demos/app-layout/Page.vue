<script setup lang="ts">
/** A page for the layout demos. It lays itself out by its own width, as the layout does. */
defineProps<{ title: string }>()
const metrics = [
  { title: 'Requests', value: 48_210, previous: 52_300 },
  { title: 'Visitors', value: 9_140, previous: 8_760 },
  {
    title: 'Cache hit rate',
    value: 0.7116,
    previous: 0.8452,
    format: { style: 'percent', maximumFractionDigits: 1 } as const,
  },
  {
    title: 'Errors',
    value: 12,
    previous: 30,
    better: 'lower' as const,
  },
]
</script>

<template>
  <div class="@container flex flex-col gap-4 p-4 @3xl:p-6">
    <div class="flex flex-col gap-1">
      <h1 class="m-0 text-2xl/8">
        {{ title }}
      </h1>
      <p class="m-0 text-sm text-on-surface-variant">
        Made-up numbers for the last 24 hours.
      </p>
    </div>
    <div class="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
      <MMetric v-for="metric in metrics" :key="metric.title" v-bind="metric" />
    </div>
    <div class="grid gap-3 @4xl:grid-cols-3">
      <div v-for="box in 3" :key="box" class="h-48 rounded-md bg-on-surface/4" :class="box === 1 && '@4xl:col-span-2'" />
    </div>
  </div>
</template>
