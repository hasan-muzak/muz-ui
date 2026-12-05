<script setup lang="ts">
const data = Array.from({ length: 24 * 4 }, (_, quarter) => ({
  time: new Date(Date.UTC(2026, 11, 4, 12, quarter * 15)),
  ms: Math.round(120 + 40 * Math.sin(quarter / 9) + (quarter * 29 % 17) * 3 + (quarter === 61
    ? 130
    : 0)),
}))
</script>

<template>
  <MLineChart
    label="Response time"
    :data="data"
    x="time"
    :series="[{ key: 'ms', name: 'Response time' }]"
    :format="{ style: 'unit', unit: 'millisecond' }"
    time-zone="Europe/Istanbul"
  />
</template>
