<script setup lang="ts">
const radii = ['none', 'xs', 'sm', 'md', 'full'] as const
</script>

<template>
  <MTooltip v-for="radius in radii" :key="radius" :radius="radius" :text="`Radius ${radius}`">
    <MButton variant="outlined">
      {{ radius }}
    </MButton>
  </MTooltip>
</template>
