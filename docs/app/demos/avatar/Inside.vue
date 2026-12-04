<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MTag :avatar="{ name: 'Ada Lovelace' }" label="Ada" size="lg" />
  <MTag :avatar="{ name: 'Alan Turing' }" label="Alan" size="lg" variant="filled" color="primary" />
  <MChip :avatar="face('#0b7a75')" label="Grace" size="lg" radius="full" />
  <MList class="w-56">
    <MListItem title="Deniz Şahin" description="Owner" :avatar="{ color: 'auto', status: 'success' }" />
    <MListItem title="Émile Roux" description="Can edit" :avatar="{ color: 'auto', src: '/missing.jpg' }" />
  </MList>
</template>
