<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MTag icon="folder" label="Invoices" />
  <MTag icon="lock" label="Private" color="warning" />
  <MTag :avatar="face('#6750a4')" label="Ada" />
  <MTag :avatar="face('#0b7a75')" label="Grace" size="lg" variant="outlined" />
</template>
