<script setup lang="ts">
const data = [212, 241, 198, 276, 305, 164, 132].map((orders, day) => ({
  date: new Date(Date.UTC(2026, 10, 22 + day)).toISOString().slice(0, 10),
  orders,
}))
</script>

<template>
  <MBarChart
    label="Orders per day"
    :data="data"
    x="date"
    series="orders"
    show-values
    :ui="{
      bar: 'opacity-80 hover:opacity-100',
      value: 'font-semibold text-on-surface',
      xAxis: 'h-6',
      tick: 'uppercase',
      cursor: 'bg-primary/8',
    }"
  />
</template>
