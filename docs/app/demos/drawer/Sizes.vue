<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const
</script>

<template>
  <MDrawer v-for="size in sizes" :key="size" :size="size" :title="`Size ${size}`">
    <template #trigger>
      <MButton variant="outlined">
        {{ size }}
      </MButton>
    </template>
    The width is a maximum. Except for full, a strip of the page always stays visible.
  </MDrawer>
</template>
