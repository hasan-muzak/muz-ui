<script setup lang="ts">
const variants = ['tonal', 'outlined', 'filled'] as const
</script>

<template>
  <div v-for="variant in variants" :key="variant" class="flex w-full flex-wrap justify-center gap-2">
    <MTag :variant="variant" label="neutral" />
    <MTag :variant="variant" color="primary" label="primary" />
    <MTag :variant="variant" color="secondary" label="secondary" />
    <MTag :variant="variant" color="tertiary" label="tertiary" />
    <MTag :variant="variant" color="error" label="error" />
    <MTag :variant="variant" color="success" label="success" />
    <MTag :variant="variant" color="warning" label="warning" />
    <MTag :variant="variant" color="info" label="info" />
  </div>
</template>
