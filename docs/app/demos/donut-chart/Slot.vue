<script setup lang="ts">
const data = [
  { name: 'Reached', value: 92 },
  { name: 'Missing', value: 8 },
]
</script>

<template>
  <MDonutChart label="Score" :data="data" :colors="['success', 'var(--mz-color-outline-variant)']" :legend="false" :tooltip="false" :thickness="14" :size="160">
    <template #center>
      <MIcon name="rocket_launch" :size="28" class="text-success" />
      <span class="text-sm font-semibold">92 of 100</span>
    </template>
  </MDonutChart>
</template>
