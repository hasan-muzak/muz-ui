<script setup lang="ts">
const data = [
  { name: 'Türkiye', value: 18_420 },
  { name: 'Germany', value: 9_310 },
  { name: 'United States', value: 7_280 },
  { name: 'Netherlands', value: 3_940 },
]
</script>

<template>
  <MDonutChart
    label="Visits by country"
    :data="data"
    :ui="{
      centerValue: 'text-primary',
      centerLabel: 'uppercase tracking-wide',
      legendName: 'font-medium',
      swatch: 'rounded-full',
      tooltip: 'rounded-lg',
    }"
  />
</template>
