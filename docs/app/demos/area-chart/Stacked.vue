<script setup lang="ts">
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  tr: Math.round(4200 + 1100 * Math.sin(day / 3) + day * 60),
  de: Math.round(2900 + 500 * Math.cos(day / 4) + day * 37 % 400),
  us: Math.round(1800 + 400 * Math.sin(day / 2)),
  other: Math.round(900 + day * 53 % 300),
}))
</script>

<template>
  <MAreaChart
    stacked
    label="Requests by country"
    :data="data"
    x="date"
    :series="[
      { key: 'tr', name: 'Türkiye' },
      { key: 'de', name: 'Germany' },
      { key: 'us', name: 'United States' },
      { key: 'other', name: 'Others', color: 'neutral' },
    ]"
  />
</template>
