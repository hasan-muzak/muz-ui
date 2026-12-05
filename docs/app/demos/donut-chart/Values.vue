<script setup lang="ts">
const data = [
  { team: 'Compute', cost: 4210 },
  { team: 'Storage', cost: 1860 },
  { team: 'Network', cost: 1120 },
  { team: 'Support', cost: 490 },
]
</script>

<template>
  <MDonutChart
    label="Spending"
    :data="data"
    x="team"
    series="cost"
    legend-value="both"
    total-label="This month"
    :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
  />
</template>
