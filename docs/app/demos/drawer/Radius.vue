<script setup lang="ts">
const radii = ['none', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MDrawer v-for="radius in radii" :key="radius" :radius="radius" :title="`Radius ${radius}`">
    <template #trigger>
      <MButton variant="outlined">
        {{ radius }}
      </MButton>
    </template>
  </MDrawer>
</template>
