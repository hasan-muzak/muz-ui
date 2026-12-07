<script setup lang="ts">
import { ref } from 'vue'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const lists = ref(Object.fromEntries(sizes.map(size => [
  size,
  [
    { id: 1, title: `${size} one` },
    { id: 2, title: `${size} two` },
  ],
])))
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-5">
    <MSortableList
      v-for="size in sizes"
      :key="size"
      v-model="lists[size]!"
      :size="size"
      handle
      :label="size"
    />
  </div>
</template>
