<script setup lang="ts">
const variants = [
  'outlined',
  'elevated',
  'filled',
  'tonal',
] as const
</script>

<template>
  <MCardGroup class="w-full" :min-width="140">
    <MCard v-for="variant in variants" :key="variant" :variant="variant" :title="variant">
      The quick brown fox jumps over the lazy dog.
    </MCard>
    <MCard variant="tonal" color="primary" title="tonal, primary">
      The quick brown fox jumps over the lazy dog.
    </MCard>
  </MCardGroup>
</template>
