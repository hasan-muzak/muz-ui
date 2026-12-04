<script setup>
const variants = [
  'primary',
  'secondary',
  'tonal',
  'segmented',
]
const items = [
  { label: 'Day' },
  { label: 'Week' },
  { label: 'Month' },
]
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-6">
    <MTabs v-for="variant in variants" :key="variant" :variant="variant" :items="items" :aria-label="variant" />
  </div>
</template>
