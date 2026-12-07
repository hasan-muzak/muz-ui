<script setup lang="ts">
const data = Array.from({ length: 48 }, (_, hour) => ({
  time: new Date(Date.UTC(2026, 11, 3, hour)).toISOString(),
  bandwidth: Math.round(42 + 22 * Math.sin((hour - 8) / 3.8) + hour * 31 % 9),
}))
</script>

<template>
  <MAreaChart
    label="Bandwidth"
    :data="data"
    x="time"
    series="bandwidth"
    :format="{ style: 'unit', unit: 'gigabyte' }"
    :ui="{
      legendItem: 'font-semibold',
      tick: 'text-primary',
      grid: 'border-dashed',
      line: '[stroke-width:3px]',
      gradientStart: '[stop-opacity:0.5]',
      tooltipTitle: 'font-bold',
      tooltipValue: 'text-primary',
    }"
  />
</template>
