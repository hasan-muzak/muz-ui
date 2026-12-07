<script setup lang="ts">
import type { ListEntry } from '@badelellc/ui'

/** A week by the day. The same on the server. */
const days = [
  '2026-11-29',
  '2026-11-30',
  '2026-12-01',
  '2026-12-02',
  '2026-12-03',
  '2026-12-04',
  '2026-12-05',
]
const data = days.map((day, index) => {
  const noise = (seed: number) => Math.abs(Math.sin((index + 1) * seed) * 43758.5453) % 1
  return {
    day,
    calls: Math.round(800 + noise(2.3) * 600),
    visitors: Math.round(120 + noise(6.1) * 90),
    failed: Math.round(noise(4.4) * 24),
  }
})

const metrics = [
  { value: 'calls', label: 'API calls', icon: 'trending_up' },
  { value: 'visitors', label: 'Visitors', icon: 'person' },
  { value: 'failed', label: 'Failed calls', icon: 'error' },
]
/** Without icons: in the title they would be one more thing to read. */
const choices = metrics.map(({ value, label }) => ({ value, label }))
const shown = ref('calls')
const name = computed(() => metrics.find(metric => metric.value === shown.value)!.label)

const items: ListEntry[] = [
  ...metrics.map(metric => ({ title: metric.label, icon: metric.icon, value: metric.value })),
  { type: 'divider' },
  {
    title: 'Breakdowns',
    icon: 'bar_chart',
    items: [
      { title: 'Browsers', icon: 'public', value: 'browsers' },
      { title: 'Countries', icon: 'language', value: 'countries' },
    ],
  },
]
const picked = ref('calls')
watch(picked, (value) => {
  if (metrics.some(metric => metric.value === value))
    shown.value = value
})
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MChartCard chart="bar" :data="data" x="day" :series="[{ key: shown, name }]" :height="220" :label="name">
      <template #title>
        <MSelect v-model="shown" :options="choices" variant="text" size="sm" aria-label="What is shown" class="-ms-2 w-fit" :ui="{ input: 'font-medium text-on-surface' }" />
      </template>
    </MChartCard>
    <MChartCard :data="data" x="day" :series="[{ key: shown, name }]" :height="220" :label="name">
      <template #title>
        <MMenu v-model="picked" :items="items">
          <template #trigger>
            <MButton variant="tonal" color="secondary" size="sm" trailing-icon="expand_more" class="-ms-1">
              {{ name }}
            </MButton>
          </template>
        </MMenu>
      </template>
    </MChartCard>
  </MCardGroup>
</template>
