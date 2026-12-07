<script setup lang="ts">
const items = [
  { status: 'operational', label: 'Operational' },
  { status: 'degraded', label: 'Degraded' },
  { status: 'down', label: 'Down' },
  { status: 'maintenance', label: 'Maintenance' },
  { status: 'unknown', label: 'No data' },
  { color: 'tertiary', label: 'Any colour: tertiary' },
  { color: 'primary', label: 'Any colour: primary' },
] as const
</script>

<template>
  <MStatusTracker :items="[...items]" class="max-w-sm" />
</template>
