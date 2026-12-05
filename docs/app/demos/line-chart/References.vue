<script setup lang="ts">
const data = Array.from({ length: 49 }, (_, index) => ({
  time: `2026-12-05T${String(6 + Math.floor(index / 6)).padStart(2, '0')}:${index % 6}0`,
  cpu: 0.34 + 0.08 * Math.sin(index / 4) + (index * 31 % 9) / 200 + (index > 21
    ? 0.22
    : 0),
}))
</script>

<template>
  <MLineChart
    label="CPU"
    :data="data"
    x="time"
    series="cpu"
    :max="1"
    :format="{ style: 'percent' }"
    :references="[
      { y: 0.8, label: 'Limit', color: 'error' },
      { x: '2026-12-05T09:30', label: 'Release 4.2' },
    ]"
  />
</template>
