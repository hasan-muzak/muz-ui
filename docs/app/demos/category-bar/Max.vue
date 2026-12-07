<script setup lang="ts">
const items = [
  { label: 'Photos', value: 182 },
  { label: 'Apps', value: 96 },
  { label: 'Mail', value: 41 },
]
const format = { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 0 } as const
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <MCategoryBar :items="items" :max="512" :format="format" label="Storage" legend />
    <MCategoryBar :items="items" :max="512" :format="format" rest-label="Free" label="Storage" legend legend-value="value" />
  </div>
</template>
