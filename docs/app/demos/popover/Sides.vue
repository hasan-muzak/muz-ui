<script setup lang="ts">
const sides = ['top', 'right', 'bottom', 'left'] as const
</script>

<template>
  <MPopover v-for="side in sides" :key="side" :side="side" arrow>
    <template #trigger>
      <MButton variant="outlined">
        {{ side }}
      </MButton>
    </template>
    On the {{ side }}
  </MPopover>
</template>
