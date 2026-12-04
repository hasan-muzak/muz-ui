<script setup lang="ts">
const sides = ['top', 'right', 'bottom', 'left'] as const
</script>

<template>
  <MTooltip v-for="side in sides" :key="side" :side="side" :text="`On the ${side}`">
    <MButton variant="outlined">
      {{ side }}
    </MButton>
  </MTooltip>
</template>
