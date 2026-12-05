<script setup lang="ts">
const data = Array.from({ length: 48 }, (_, index) => ({
  time: Date.UTC(2026, 11, 5, 0, index * 30),
  p50: Math.round(120 + 30 * Math.sin(index / 5)),
  p99: Math.round(380 + 90 * Math.sin(index / 5) + (index % 11 === 0
    ? 240
    : 0)),
}))
const ms = (value: number) => `${Math.round(value)} ms`
</script>

<template>
  <MCardGroup :columns="{ base: 1, md: 2 }" class="w-full">
    <MChartCard
      title="Response time"
      summary="average"
      info="The average of each line, over the day."
      :data="data"
      x="time"
      x-type="time"
      :series="[{ key: 'p50', name: 'P50' }, { key: 'p99', name: 'P99' }]"
      :format="ms"
      :height="220"
    />
    <MChartCard
      title="Slowest response"
      summary="max"
      chart="area"
      :data="data"
      x="time"
      x-type="time"
      :series="[{ key: 'p99', name: 'P99', color: 'warning' }]"
      :format="ms"
      :references="[{ y: 750, label: 'Limit', color: 'error' }]"
      :height="220"
    />
  </MCardGroup>
</template>
