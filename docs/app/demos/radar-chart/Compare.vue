<script setup lang="ts">
const data = [
  { skill: 'Speed', now: 86, before: 64 },
  { skill: 'Security', now: 78, before: 72 },
  { skill: 'Accessibility', now: 92, before: 58 },
  { skill: 'Search', now: 69, before: 74 },
  { skill: 'Best practices', now: 83, before: 66 },
  { skill: 'Privacy', now: 74, before: 51 },
]
</script>

<template>
  <MRadarChart
    label="Scores of two months"
    :data="data"
    x="skill"
    :series="[{ key: 'now', name: 'This month' }, { key: 'before', name: 'Last month' }]"
    :max="100"
    :height="320"
  />
</template>
