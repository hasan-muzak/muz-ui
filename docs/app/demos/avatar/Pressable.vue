<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MMenu
    :items="[
      { title: 'Profile', icon: 'person' },
      { title: 'Settings', icon: 'settings' },
      { type: 'divider' },
      { title: 'Sign out', icon: 'logout' },
    ]"
  >
    <template #trigger>
      <MAvatar as="button" size="lg" :src="face('#6750a4')" name="Ada Lovelace" aria-label="Account of Ada Lovelace" />
    </template>
  </MMenu>
  <MAvatar to="/components/avatar" size="lg" name="Alan Turing" color="primary" />
</template>
