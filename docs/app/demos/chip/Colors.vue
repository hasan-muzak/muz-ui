<script setup lang="ts">
const colors = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
] as const
const variants = [
  'outlined',
  'tonal',
  'elevated',
  'text',
] as const
</script>

<template>
  <div v-for="variant in variants" :key="variant" class="flex w-full flex-wrap justify-center gap-2">
    <MChip v-for="color in colors" :key="color" :variant="variant" :color="color" icon="bolt" :label="color" />
  </div>
</template>
