<script setup lang="ts">
const start = Date.parse('2026-12-05T00:00:00Z')
const data = Array.from({ length: 96 }, (_, index) => ({
  time: start + index * 900_000,
  count: Math.round(120 + 90 * Math.sin(index / 14) + index * 41 % 60),
}))
</script>

<template>
  <MCardGroup class="w-full" title-variant="label" :columns="2" :min-width="280">
    <MCard title="Requests">
      <MHistogram label="Requests" readonly :y-axis="false" :data="data" series="count" :bars="48" :height="56" />
    </MCard>
    <MCard title="Errors">
      <MHistogram label="Errors" readonly :y-axis="false" :data="data.filter((_, index) => index % 7 === 3)" :series="[{ key: 'count', name: 'Errors', color: 'error' }]" :interval="1_800_000" :height="56" />
    </MCard>
  </MCardGroup>
</template>
