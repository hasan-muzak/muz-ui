<script setup lang="ts">
const start = Date.parse('2026-12-05T12:00:00Z')
const data = Array.from({ length: 180 }, (_, minute) => ({
  time: start + minute * 60_000,
  info: Math.max(0, Math.round(26 + 20 * Math.sin(minute / 22) + minute * 37 % 13)),
  warning: minute * 11 % 7,
  error: minute > 104 && minute < 128
    ? 8 + minute * 5 % 11
    : Number(minute % 19 === 0),
}))
const series = [
  { key: 'error', name: 'Error', color: 'error' },
  { key: 'warning', name: 'Warning', color: 'warning' },
  {
    key: 'info',
    name: 'Info',
    color: 'primary',
    tonal: true,
  },
]
</script>

<template>
  <MHistogram label="Logs by severity" :data="data" :series="series" :height="96" />
</template>
