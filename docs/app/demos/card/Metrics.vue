<script setup lang="ts">
const points = [
  4,
  6,
  5,
  9,
  8,
  14,
  11,
  16,
  13,
  20,
  18,
  24,
]
</script>

<template>
  <MCardGroup :columns="{ base: 1, sm: 2, lg: 4 }" class="w-full">
    <MMetric title="Requests" :value="1_012" :previous="900" :trend="points" />
    <MMetric title="Cache hit rate" :value="0.712" :previous="0.845" :format="{ style: 'percent', maximumFractionDigits: 1 }" :trend="[...points].reverse()" />
    <MMetric title="Response time" :value="654" :previous="712" better="lower" unit="ms" chart="line" :trend="points" />
    <MMetric title="Errors" :value="0.0002" :previous="0.0001" better="lower" :format="{ style: 'percent', maximumFractionDigits: 2 }" color="error" :trend="[2, 2, 3, 2, 2, 12, 4, 3, 2, 18, 6, 4]" />
  </MCardGroup>
</template>
