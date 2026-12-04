<script setup lang="ts">
const regions = [
  'Frankfurt',
  'London',
  'Virginia',
  'Singapore',
  'São Paulo',
]
const servers = Array.from({ length: 10_000 }, (_, index) => ({
  value: index + 1,
  label: `server-${String(index + 1).padStart(5, '0')}`,
  trailing: regions[index % regions.length],
  keywords: regions[index % regions.length],
}))
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete label="Server" :options="servers" :model-value="5000" />
    <MSelect label="The same in a select" :options="servers" :model-value="5000" />
  </div>
</template>
