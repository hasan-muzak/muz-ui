<script setup lang="ts">
const data = [
  { name: 'Passed', value: 1284 },
  { name: 'Failed', value: 61 },
  { name: 'Flaky', value: 112 },
  { name: 'Skipped', value: 95 },
]
</script>

<template>
  <MDonutChart
    label="Checks"
    :data="data"
    :colors="{ Passed: 'success', Failed: 'error', Flaky: 'warning', Skipped: 'neutral' }"
    legend-value="value"
    total-label="Checks"
  />
</template>
