<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MAvatar size="xs" name="Ada Lovelace" color="primary" />
  <MAvatar size="sm" name="Ada Lovelace" color="primary" />
  <MAvatar size="md" name="Ada Lovelace" color="primary" />
  <MAvatar size="lg" name="Ada Lovelace" color="primary" />
  <MAvatar size="xl" name="Ada Lovelace" color="primary" />
  <MAvatar :size="80" name="Ada Lovelace" color="primary" />
  <MAvatar size="xs" :src="face('#0b7a75')" name="Alan Turing" status="success" />
  <MAvatar size="sm" :src="face('#0b7a75')" name="Alan Turing" status="success" />
  <MAvatar size="md" :src="face('#0b7a75')" name="Alan Turing" status="success" />
  <MAvatar size="lg" :src="face('#0b7a75')" name="Alan Turing" status="success" />
  <MAvatar size="xl" :src="face('#0b7a75')" name="Alan Turing" status="success" />
  <MAvatar :size="80" :src="face('#0b7a75')" name="Alan Turing" status="success" />
</template>
