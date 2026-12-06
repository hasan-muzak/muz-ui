<script setup>
const items = [
  { label: 'Home', icon: 'home' },
  { label: 'Files', icon: 'folder' },
]
</script>

<template>
  <div class="grid grid-cols-2 items-center gap-x-8 gap-y-4">
    <template v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size">
      <MTabs :size="size" :items="items" :aria-label="size" />
      <MTabs :size="size" :items="items" variant="segmented" :aria-label="`${size}, segmented`" />
    </template>
  </div>
</template>
