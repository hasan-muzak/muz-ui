<script setup>
const colors = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
]
const items = [
  { label: 'One' },
  { label: 'Two' },
]
</script>

<template>
  <div class="grid grid-cols-2 gap-x-8 gap-y-4">
    <template v-for="color in colors" :key="color">
      <MTabs :color="color" :items="items" :aria-label="color" />
      <MTabs :color="color" :items="items" variant="tonal" :aria-label="`${color}, tonal`" />
    </template>
  </div>
</template>
