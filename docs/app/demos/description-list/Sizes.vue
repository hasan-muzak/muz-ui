<script setup lang="ts">
const items = [
  { label: 'Requests', value: '1.2M' },
  { label: 'Cached', value: '84%' },
  { label: 'Errors', value: '0.02%' },
]
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <MDescriptionList v-for="size in sizes" :key="size" :items="items" :size="size" divided :label-width="96" />
  </div>
</template>
