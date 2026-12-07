<script setup lang="ts">
const data = [
  { label: 'Passed', value: 1284, color: 'success' as const },
  { label: 'Skipped', value: 96, color: 'warning' as const },
  { label: 'Failed', value: 31, color: 'error' as const },
  { label: 'Flaky', value: 54, color: 7 as const },
]
</script>

<template>
  <MTreemap :data="data" label="Tests" :height="200" radius="md" class="w-full" />
</template>
