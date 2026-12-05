<script setup lang="ts">
const data = [
  { name: 'Used', value: 68 },
  { name: 'Free', value: 32 },
]
</script>

<template>
  <MDonutChart
    half
    class="mx-auto"
    label="Storage"
    :data="data"
    :colors="['primary', 'var(--mz-color-outline-variant)']"
    :size="240"
    :thickness="22"
    legend="bottom"
    legend-value="value"
    :format="{ style: 'unit', unit: 'gigabyte' }"
  >
    <template #center>
      <span class="text-3xl/8 font-semibold">68%</span>
      <span class="text-xs text-on-surface-variant">of 100 GB used</span>
    </template>
  </MDonutChart>
</template>
