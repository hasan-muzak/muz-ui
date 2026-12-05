<script setup lang="ts">
import type { MetricProps } from '@muz/ui'

const metrics: MetricProps[] = [
  {
    title: 'Sign-ups',
    value: 1_284,
    previous: 1_120,
    description: 'Last 30 days',
  },
  {
    title: 'Active users',
    value: 8_410,
    previous: 8_950,
    description: 'Last 30 days',
  },
  {
    title: 'Monthly revenue',
    value: 24_600,
    previous: 22_150,
    format: {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    },
  },
  {
    title: 'Churn',
    value: 0.021,
    previous: 0.026,
    better: 'lower',
    format: { style: 'percent', maximumFractionDigits: 1 },
    change: 'difference',
  },
  {
    title: 'Response time',
    value: 182,
    previous: 175,
    better: 'lower',
    unit: 'ms',
  },
  {
    title: 'Uptime',
    value: 0.9998,
    previous: 0.9991,
    format: { style: 'percent', maximumFractionDigits: 2 },
    change: 'difference',
  },
  {
    title: 'Open tickets',
    value: 37,
    previous: 52,
    better: 'lower',
  },
  {
    title: 'NPS',
    value: 52,
    previous: 48,
    change: 'difference',
    info: 'Promoters minus detractors, from -100 to 100.',
  },
]
</script>

<template>
  <MCardGroup joined surface :columns="{ base: 1, sm: 2, lg: 4 }" class="w-full">
    <MMetric v-for="metric in metrics" :key="metric.title" v-bind="metric" />
  </MCardGroup>
</template>
