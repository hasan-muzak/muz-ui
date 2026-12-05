<script setup lang="ts">
const trend = Array.from({ length: 30 }, (_, day) => ({
  time: Date.UTC(2026, 10, 6 + day),
  value: Math.round(320 + 90 * Math.sin(day / 3) + day * 6 + (day * 7 % 5) * 14),
}))
</script>

<template>
  <MCardGroup :columns="{ base: 1, md: 3 }" class="w-full">
    <MMetric title="Area" :value="512" :previous="430" :trend="trend" />
    <MMetric title="Line" :value="512" :previous="430" :trend="trend" chart="line" color="tertiary" />
    <MMetric title="Bar" :value="512" :previous="430" :trend="trend" chart="bar" color="info" :chart-height="72" />
  </MCardGroup>
</template>
