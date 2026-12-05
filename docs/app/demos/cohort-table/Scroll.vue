<script setup lang="ts">
import { cohorts } from './cohorts'

/** Every day of three weeks: wider and taller than the card. */
const days = Array.from({ length: 22 }, (_, day) => day)
const rows = cohorts(26).map((row, index) => {
  // Some weeks keep people better than others, and the gap grows.
  const mood = 0.85 + (Math.abs(Math.sin((index + 1) * 9.7) * 43758.5453) % 1) * 0.3
  return {
    ...row,
    values: days.slice(0, row.values.length * 3).map(day => Math.round(row.size! * (day === 0
      ? 1
      : 0.34 * mood ** (1 + day / 10) * (day + 1) ** -0.5))),
  }
})
</script>

<template>
  <MCard title="Daily retention" title-variant="label" flush class="w-full">
    <MCohortTable :rows="rows" :periods="days.map(day => `Day ${day}`)" relative="size" scale="period" size-label="Installs" :max-height="360" label="Daily retention" class="pb-(--mz-card-pad)" />
  </MCard>
</template>
