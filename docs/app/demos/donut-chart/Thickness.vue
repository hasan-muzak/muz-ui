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
    <MDonutChart v-for="thickness in [12, 30, 60, 100]" :key="thickness" :thickness="thickness" :data="data" :label="`${thickness}%`" :size="140" :legend="false" />
  </div>
</template>
