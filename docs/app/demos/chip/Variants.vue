<script setup lang="ts">
const variants = [
  'outlined',
  'tonal',
  'elevated',
  'text',
] as const
</script>

<template>
  <div v-for="variant in variants" :key="variant" class="flex w-full flex-wrap justify-center gap-2">
    <MChip :variant="variant" icon="bolt" :label="variant" />
    <MChip :variant="variant" :model-value="false" label="Off" />
    <MChip :variant="variant" :model-value="true" label="On" />
    <MChip :variant="variant" :model-value="true" icon="bolt" label="On" removable />
  </div>
</template>
