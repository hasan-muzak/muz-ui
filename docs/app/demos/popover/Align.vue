<script setup lang="ts">
const aligns = ['start', 'center', 'end'] as const
</script>

<template>
  <MPopover v-for="align in aligns" :key="align" :align="align" size="sm">
    <template #trigger>
      <MButton variant="outlined">
        {{ align }}
      </MButton>
    </template>
    Lined up with the {{ align }} of its button.
  </MPopover>
</template>
