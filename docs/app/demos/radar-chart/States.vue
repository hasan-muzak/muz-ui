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
  <div class="grid w-full gap-6 sm:grid-cols-3">
    <MRadarChart :data="[]" x="skill" series="now" label="Nothing" :height="200" />
    <MRadarChart loading :data="null" x="skill" series="now" label="On its way" :height="200" />
    <MRadarChart loading :data="data" x="skill" series="now" :max="100" label="Newer values on their way" :height="200" />
  </div>
</template>
