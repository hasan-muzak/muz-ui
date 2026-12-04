<script setup lang="ts">
const radii = ['none', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MPopover v-for="radius in radii" :key="radius" :radius="radius" :title="radius">
    <template #trigger>
      <MButton variant="outlined">
        {{ radius }}
      </MButton>
    </template>
  </MPopover>
</template>
