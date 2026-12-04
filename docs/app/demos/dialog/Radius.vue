<script setup lang="ts">
const radii = ['none', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MDialog v-for="radius in radii" :key="radius" :radius="radius" :title="`Radius ${radius}`" description="From the theme's shape scale.">
    <template #trigger>
      <MButton variant="outlined">
        {{ radius }}
      </MButton>
    </template>
  </MDialog>
</template>
