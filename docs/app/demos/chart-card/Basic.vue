<script setup lang="ts">
import type { ChartSeries } from '@badelellc/ui'

/** A day in quarters of an hour: quiet, with a spike now and then. The same on the server. */
const data = Array.from({ length: 96 }, (_, index) => {
  const noise = (seed: number) => Math.abs(Math.sin(index * seed) * 43758.5453) % 1
  const spike = index === 31 || index === 50 || index === 75
  const requests = Math.round(spike
    ? 20 + noise(12.9898) * 50
    : noise(12.9898) ** 3 * 14)
  // Each hour has its own mix, so the lines do not lie on each other.
  const ok = Math.round(requests * (0.15 + noise(4.1) * 0.5))
  const redirect = Math.round((requests - ok) * noise(7.3))
  return {
    time: Date.UTC(2026, 11, 4, 4, index * 15),
    requests,
    ok,
    redirect,
    missing: requests - ok - redirect,
  }
})

const group = ref('None')
const series = computed<(string | ChartSeries)[]>(() => group.value === 'Status code'
  ? [
      { key: 'ok', name: '2xx' },
      { key: 'redirect', name: '3xx' },
      { key: 'missing', name: '4xx' },
    ]
  : [
      { key: 'requests', name: 'Requests' },
    ])
</script>

<template>
  <MChartCard title="Requests over time" :data="data" x="time" x-type="time" :series="series" class="w-full">
    <template #actions>
      <MSelect v-model="group" label="Group by" label-placement="start" size="sm" class="w-auto" :ui="{ root: 'gap-2', label: 'w-auto', container: 'min-w-28' }" :options="['None', 'Status code']" />
      <MButton icon="more_horiz" variant="text" color="secondary" aria-label="More about requests" />
    </template>
  </MChartCard>
</template>
