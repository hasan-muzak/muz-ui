<script setup lang="ts">
const trend = Array.from({ length: 30 }, (_, day) => ({
  time: Date.UTC(2026, 10, 6 + day),
  value: Math.round(320 + 90 * Math.sin(day / 3) + day * 6 + (day * 7 % 5) * 14),
}))
const weekly = trend.filter((_, day) => day % 3 === 0)
</script>

<template>
  <MCardGroup :columns="{ base: 1, md: 3 }" class="w-full">
    <MMetric title="Thin, close to the values" :value="512" :previous="430" :trend="trend" :line-width="1" chart-min="auto" />
    <MMetric title="Thick, linear, solid" :value="512" :previous="430" :trend="trend" :line-width="3" curve="linear" fill="solid" color="tertiary" />
    <MMetric title="Points" :value="512" :previous="430" :trend="weekly" chart="line" points color="success" />
    <MMetric title="Steps" :value="512" :previous="430" :trend="weekly" curve="step" color="warning" />
    <MMetric title="Forecast" :value="512" :previous="430" :trend="trend" chart="line" dashed :line-width="1.5" color="info" />
    <MMetric title="Thin, round bars" :value="512" :previous="430" :trend="weekly" chart="bar" :bar-width="6" bar-radius="full" color="secondary" />
  </MCardGroup>
</template>
