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
  <div class="flex flex-wrap justify-center gap-8">
    <MDonutChart :data="[]" label="Nothing" :size="140" :legend="false" />
    <MDonutChart loading :data="null" label="On its way" :size="140" :legend="false" />
    <MDonutChart loading :data="data" label="Newer values on their way" :size="140" :legend="false" />
  </div>
</template>
