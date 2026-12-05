<script setup lang="ts">
const regions = ['Europe', 'Americas', 'Asia', 'Africa']
const plans = ['Free', 'Pro', 'Team', 'Enterprise']
const counts = [
  [4_120, 1_840, 620, 180],
  [3_310, 2_020, 840, 260],
  [2_480, 960, 310, 90],
  [720, 140, 40, null],
]
const data = regions.flatMap((region, r) => plans.map((plan, p) => ({ region, plan, users: counts[r]![p] })))
</script>

<template>
  <MHeatmapChart
    :data="data"
    x="plan"
    y="region"
    value="users"
    name="Users"
    show-values
    cell-height="2.5rem"
    class="max-w-lg"
    label="Users by region and plan"
  />
</template>
