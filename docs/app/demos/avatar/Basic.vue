<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MAvatar :src="face('#6750a4')" name="Ada Lovelace" />
  <MAvatar name="Grace Hopper" />
  <MAvatar icon="groups" alt="Design team" />
  <MAvatar />
</template>
