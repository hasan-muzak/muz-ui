<script setup lang="ts">
const start = Date.parse('2026-12-05T14:42:00Z')
const data = Array.from({ length: 61 }, (_, minute) => ({
  time: new Date(start + minute * 60_000).toISOString(),
  count: minute * 7 % 5 < 3
    ? minute * 13 % 17
    : 0,
}))
</script>

<template>
  <MHistogram
    label="Logs over time"
    :data="data"
    series="count"
    count-label="Logs"
    controls
    :ui="{
      segment: 'rounded-t-xs',
      tickLabel: 'text-on-surface',
      handleKnob: 'size-4',
      panIcon: 'text-primary',
      controlsZoomIn: 'text-primary',
      legendValue: 'text-primary',
      tooltip: 'rounded-lg',
    }"
  />
</template>
