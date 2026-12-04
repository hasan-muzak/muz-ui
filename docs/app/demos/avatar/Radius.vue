<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MAvatar radius="none" size="lg" name="Muz" color="primary" variant="filled" />
  <MAvatar radius="sm" size="lg" name="Muz" color="primary" variant="filled" />
  <MAvatar radius="md" size="lg" name="Muz" color="primary" variant="filled" />
  <MAvatar radius="lg" size="lg" name="Muz" color="primary" variant="filled" />
  <MAvatar radius="full" size="lg" name="Muz" color="primary" variant="filled" />
  <MAvatar radius="md" size="lg" :src="face('#b3541e')" name="Grace Hopper" status="success" />
</template>
