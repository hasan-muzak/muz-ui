<script setup lang="ts">
const start = Date.parse('2026-12-04T21:00:00Z')
const data = Array.from({ length: 48 }, (_, index) => ({
  time: new Date(start + index * 1_800_000),
  count: Math.round(400 + 300 * Math.sin(index / 6) + index * 29 % 90),
}))
</script>

<template>
  <div class="grid w-full gap-8">
    <MHistogram label="In Istanbul" :data="data" series="count" time-zone="Europe/Istanbul" :controls="false" />
    <MHistogram label="In New York" :data="data" series="count" time-zone="America/New_York" hour12 :controls="false" />
  </div>
</template>
