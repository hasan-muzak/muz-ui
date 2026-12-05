<script setup lang="ts">
const data = [
  { name: 'Türkiye', value: 18_420 },
  { name: 'Germany', value: 9_310 },
  { name: 'United States', value: 7_280 },
  { name: 'Netherlands', value: 3_940 },
  { name: 'France', value: 2_150 },
]
</script>

<template>
  <MDonutChart :tooltip="false" label="Visits by country" :data="data" legend="bottom" :legend-value="false" />
</template>
