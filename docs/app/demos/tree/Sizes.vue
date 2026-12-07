<script setup lang="ts">
import type { TreeEntry } from './files'

const items: TreeEntry[] = [
  {
    value: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      { value: 'main', label: 'main.ts', icon: 'description' },
    ],
  },
]
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
    <MTree v-for="size in sizes" :key="size" :size="size" :items="items" :expanded="['src']" :aria-label="`Size ${size}`" />
  </div>
</template>
