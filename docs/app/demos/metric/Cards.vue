<script setup lang="ts">
import type { MetricProps } from '@badelellc/ui'

/** A day by the hour, the same on the server and in the browser. */
function day(base: number, wave: number, seed: number, spike = 0) {
  return Array.from({ length: 24 }, (_, hour) => ({
    time: Date.UTC(2026, 11, 5, hour),
    value: Math.max(0, Math.round(base + wave * Math.sin((hour + seed) / 2.5) + (hour * seed % 7) * wave / 6 + (hour === 13
      ? spike
      : 0))),
  }))
}
const metrics: MetricProps[] = [
  {
    title: 'Total requests',
    value: 48_210,
    previous: 52_300,
    trend: day(2000, 600, 3, 2400),
  },
  {
    title: 'Data transfer',
    value: 4.36,
    previous: 7.27,
    format: { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 2 },
    trend: day(180, 60, 5),
  },
  {
    title: 'Unique visitors',
    value: 9_140,
    previous: 8_760,
    trend: day(380, 120, 2),
  },
  {
    title: 'Cache hit rate',
    value: 0.7116,
    previous: 0.8452,
    format: { style: 'percent', maximumFractionDigits: 2 },
    chart: 'line',
    trend: day(70, 12, 4),
  },
  {
    title: 'Worker invocations',
    value: 22_480,
    previous: 19_410,
    chart: 'bar',
    trend: day(900, 300, 6),
  },
  {
    title: 'CPU time P90',
    value: 654,
    previous: 427,
    better: 'lower',
    format: { style: 'unit', unit: 'microsecond' },
    color: 'warning',
    trend: day(600, 200, 1),
  },
  {
    title: 'Workers errors',
    value: 0,
    previous: 0,
    better: 'lower',
    color: 'error',
    trend: [],
  },
  {
    title: 'Build minutes',
    value: 412,
    max: 500,
    description: 'Of this month',
  },
]
</script>

<template>
  <MCardGroup :columns="{ base: 1, sm: 2, xl: 4 }" class="w-full">
    <MMetric v-for="metric in metrics" :key="metric.title" v-bind="metric">
      <template #actions>
        <MButton icon="more_horiz" variant="text" color="secondary" :aria-label="`More about ${metric.title}`" />
      </template>
    </MMetric>
  </MCardGroup>
</template>
