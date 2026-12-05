<script setup lang="ts">
const data = [
  [84, -21],
  [96, -34],
  [71, -28],
  [118, -19],
  [132, -41],
  [109, -37],
  [141, -25],
  [127, -52],
  [154, -33],
  [163, -29],
  [148, -44],
  [92, -12],
].map(([joined, left], month) => ({
  month: `2026-${String(month + 1).padStart(2, '0')}`,
  joined,
  left,
}))
</script>

<template>
  <MBarChart
    stacked
    label="New and lost customers"
    :data="data"
    x="month"
    :series="[
      { key: 'joined', name: 'New', color: 'primary' },
      { key: 'left', name: 'Lost', color: 'error' },
    ]"
  />
</template>
