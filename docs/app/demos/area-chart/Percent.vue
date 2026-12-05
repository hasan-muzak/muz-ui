<script setup lang="ts">
const data = Array.from({ length: 12 }, (_, month) => ({
  month: `2026-${String(month + 1).padStart(2, '0')}`,
  chrome: 620 + month * 11,
  safari: 240 + month * 14 - month * month,
  firefox: 110 - month * 4,
}))
</script>

<template>
  <MAreaChart
    stacked="percent"
    label="Share of browsers"
    :data="data"
    x="month"
    :series="['chrome', 'safari', 'firefox']"
  />
</template>
