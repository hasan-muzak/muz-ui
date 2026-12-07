<script setup lang="ts">
const items = [
  { label: 'Done', value: 18 },
  { label: 'In progress', value: 7 },
  { label: 'Blocked', value: 2, color: 'error' as const },
]
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <MCategoryBar v-for="size in sizes" :key="size" :size="size" :items="items" :max="30" :marker="{ value: 24 }" :label="`Sprint, ${size}`" legend />
  </div>
</template>
