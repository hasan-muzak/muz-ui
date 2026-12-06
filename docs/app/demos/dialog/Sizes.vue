<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MDialog v-for="size in sizes" :key="size" :size="size" :title="`Size ${size}`" description="The width is a maximum. On a small screen every dialog leaves 16px on each side.">
    <template #trigger>
      <MButton variant="outlined">
        {{ size }}
      </MButton>
    </template>
  </MDialog>
</template>
