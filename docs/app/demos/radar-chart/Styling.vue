<script setup lang="ts">
const data = [
  { skill: 'Speed', now: 86 },
  { skill: 'Security', now: 78 },
  { skill: 'Accessibility', now: 92 },
  { skill: 'Search', now: 69 },
  { skill: 'Best practices', now: 83 },
  { skill: 'Privacy', now: 74 },
]
</script>

<template>
  <MRadarChart
    label="Scores"
    :data="data"
    x="skill"
    :series="[{ key: 'now', name: 'This month' }]"
    :max="100"
    filled
    :ui="{
      grid: 'stroke-primary/20',
      xAxis: 'font-medium text-on-surface',
      line: '[stroke-width:3px]',
      tooltipValue: 'text-primary',
    }"
  />
</template>
