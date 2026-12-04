<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MAvatar class="size-12 ring-2 ring-primary ring-offset-2 ring-offset-surface" :src="face('#6750a4')" name="Ada Lovelace" />
  <MAvatar class="size-12" color="primary" variant="filled" name="Alan Turing" :ui="{ initials: 'font-bold' }" />
  <MAvatar class="size-12">
    🍌
  </MAvatar>
</template>
