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
    <MRadarChart :data="data" x="skill" series="now" :max="100" grid="polygon" label="From name to name" :height="220" />
    <MRadarChart :data="data" x="skill" series="now" :max="100" grid="circle" y-axis :ticks="2" label="Round, with values" :height="220" />
    <MRadarChart :data="data" x="skill" series="now" :max="100" :grid="false" label="Without" :height="220" />
  </div>
</template>
