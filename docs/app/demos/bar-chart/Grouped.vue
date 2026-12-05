<script setup lang="ts">
const data = [
  {
    quarter: 'Q1',
    free: 1240,
    pro: 420,
    team: 130,
  },
  {
    quarter: 'Q2',
    free: 1510,
    pro: 560,
    team: 190,
  },
  {
    quarter: 'Q3',
    free: 1390,
    pro: 710,
    team: 240,
  },
  {
    quarter: 'Q4',
    free: 1720,
    pro: 890,
    team: 310,
  },
]
</script>

<template>
  <MBarChart
    label="Sign-ups by quarter"
    :data="data"
    x="quarter"
    :series="['free', 'pro', 'team']"
  />
</template>
