<script setup lang="ts">
const sides = ['left', 'right', 'top', 'bottom'] as const
</script>

<template>
  <MDrawer v-for="side in sides" :key="side" :side="side" :title="`From the ${side}`" description="Escape, a press outside or a swipe towards the edge closes it.">
    <template #trigger>
      <MButton variant="outlined">
        {{ side }}
      </MButton>
    </template>
  </MDrawer>
</template>
