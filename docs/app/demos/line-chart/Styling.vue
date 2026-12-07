<script setup lang="ts">
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  cached: Math.round(9200 + 2600 * Math.sin(day / 3.2) + day * 130 + (day * 37 % 11) * 120),
  origin: Math.round(3900 + 900 * Math.cos(day / 2.4) + (day * 53 % 13) * 90),
}))
</script>

<template>
  <MLineChart
    label="Requests per day"
    :data="data"
    x="date"
    :series="['cached', 'origin']"
    :ui="{
      legend: 'justify-end',
      swatch: 'rounded-full',
      yAxis: 'font-medium',
      cursor: 'stroke-primary',
      dot: 'ring-4',
      tooltip: 'rounded-lg',
    }"
  />
</template>
