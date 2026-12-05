<script setup lang="ts">
/** A day in quarters of an hour, with a burst now and then. The same on the server. */
const data = Array.from({ length: 96 }, (_, index) => {
  const noise = (seed: number) => Math.abs(Math.sin((index + 1) * seed) * 43758.5453) % 1
  const burst = index === 9 || index === 62
  const cache = Math.round(burst
    ? 120 + noise(3.7) * 90
    : noise(3.7) ** 4 * 12)
  return {
    time: Date.UTC(2026, 11, 4, 9, index * 15),
    blocked: Math.round(noise(8.1) ** 6 * (index === 62
      ? 30
      : 4)),
    cache,
    origin: Math.round(noise(5.9) ** 8 * 3),
  }
})
const series = [
  { key: 'blocked', name: 'Blocked', color: 'error' },
  { key: 'cache', name: 'Served from cache', color: 'warning' },
  { key: 'origin', name: 'Served by origin', color: 'info' },
]
const group = ref('All')
</script>

<template>
  <MChartCard
    layout="layered"
    title="Requests blocked and served"
    info="Every request that reached the edge, by what was done with it."
    total
    :data="data"
    x="time"
    x-type="time"
    :series="series"
    :height="260"
    class="w-full"
  >
    <template #actions>
      <MSelect v-model="group" label="Group by" label-placement="start" size="sm" class="w-auto" :ui="{ root: 'gap-2', label: 'w-auto', container: 'min-w-36' }" :options="['All', 'Country', 'Status code']" />
      <MButton icon="more_horiz" variant="text" color="secondary" aria-label="More about requests" />
    </template>
  </MChartCard>
</template>
