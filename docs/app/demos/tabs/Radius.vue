<script setup>
const items = [
  { label: 'Monthly' },
  { label: 'Yearly' },
]
</script>

<template>
  <div class="grid grid-cols-3 gap-x-8 gap-y-4">
    <template v-for="radius in ['none', 'sm', 'lg', 'full']" :key="radius">
      <MTabs :radius="radius" :items="items" :aria-label="`${radius}, primary`" />
      <MTabs :radius="radius" :items="items" variant="segmented" :aria-label="radius" />
      <MTabs :radius="radius" :items="items" variant="tonal" :aria-label="`${radius}, tonal`" />
    </template>
  </div>
</template>
