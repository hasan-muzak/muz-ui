<script setup lang="ts">
const data = Array.from({ length: 48 }, (_, hour) => ({
  time: new Date(Date.UTC(2026, 11, 3, hour)).toISOString(),
  bandwidth: Math.round(42 + 22 * Math.sin((hour - 8) / 3.8) + hour * 31 % 9),
}))
</script>

<template>
  <MChartCard
    title="Bandwidth"
    info="What left the edge, in both directions."
    chart="area"
    :data="data"
    x="time"
    x-type="time"
    series="bandwidth"
    :format="{ style: 'unit', unit: 'gigabyte' }"
    class="w-full"
    :ui="{
      title: 'font-bold',
      info: 'text-primary',
      tooltipArrow: 'hidden',
      chartLegendValue: 'text-primary',
      chartLine: '[stroke-width:3px]',
      chartTick: 'text-on-surface',
      chartTooltipTitle: 'font-bold',
    }"
  />
</template>
