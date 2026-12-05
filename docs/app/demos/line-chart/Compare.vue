<script setup lang="ts">
const now = [
  24_100,
  26_300,
  29_800,
  28_400,
  33_200,
  35_900,
  34_100,
  38_700,
  41_200,
  40_300,
  44_800,
  35_200,
]
const before = [
  19_400,
  20_100,
  22_700,
  23_900,
  24_300,
  26_800,
  27_200,
  26_400,
  29_900,
  31_700,
  32_100,
  33_500,
]
const data = now.map((value, index) => ({ month: `2026-${String(index + 1).padStart(2, '0')}`, now: value, before: before[index] }))
</script>

<template>
  <MLineChart
    label="Revenue"
    :data="data"
    x="month"
    :series="[
      { key: 'now', name: '2026', color: 'primary', value: '$412K' },
      { key: 'before', name: '2025', color: 'neutral', dashed: true, value: '$318K' },
    ]"
    :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
  />
</template>
