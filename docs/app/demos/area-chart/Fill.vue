<script setup lang="ts">
const fills = ['gradient', 'solid'] as const
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  in: Math.round(60 + 18 * Math.sin(day / 3) + day * 37 % 11),
  out: Math.round(28 + 8 * Math.cos(day / 3) + day * 23 % 7),
}))
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <MAreaChart v-for="fill in fills" :key="fill" :fill="fill" curve="linear" :data="data" x="date" :series="['in', 'out']" :label="fill" :height="200" />
  </div>
</template>
