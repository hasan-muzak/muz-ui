<script setup lang="ts">
const series = [
  { key: 'ok', name: '2xx', color: 'success' },
  { key: 'moved', name: '3xx', color: 'info' },
  { key: 'missing', name: '4xx', color: 'warning' },
  { key: 'failed', name: '5xx', color: 'error' },
]
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  ok: Math.round(8200 + 2100 * Math.sin(day / 3)),
  moved: 900 + day * 37 % 420,
  missing: 520 + day * 53 % 610,
  failed: day === 17
    ? 2400
    : 60 + day * 29 % 90,
}))
</script>

<template>
  <div class="grid w-full gap-6">
    <MBarChart stacked label="Status codes" :data="data" x="date" :series="series" />
    <MBarChart stacked="percent" label="Share of status codes" :data="data" x="date" :series="series" :height="180" :legend="false" />
  </div>
</template>
