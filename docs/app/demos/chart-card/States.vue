<script setup lang="ts">
const data = Array.from({ length: 24 }, (_, hour) => ({
  time: Date.UTC(2026, 11, 5, hour),
  requests: Math.round(40 + 25 * Math.sin(hour / 3)),
}))
const series = [
  { key: 'requests', name: 'Requests' },
]
</script>

<template>
  <MCardGroup :columns="{ base: 1, md: 3 }" class="w-full">
    <MChartCard title="Loading again" loading :data="data" x="time" x-type="time" :series="series" :height="200" />
    <MChartCard title="Loading" loading :data="null" x="time" x-type="time" :series="series" :height="200" />
    <MChartCard title="Nothing yet" :data="[]" x="time" x-type="time" :series="series" :height="200" />
  </MCardGroup>
</template>
