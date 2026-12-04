<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
</script>

<template>
  <MAvatar size="lg" :src="face('#6750a4')" name="Ada Lovelace" status="success" status-label="Online" />
  <MAvatar size="lg" name="Alan Turing" color="info" status="warning" status-label="Away" />
  <MAvatar size="lg" name="Grace Hopper" status="neutral" status-label="Offline" />
  <MAvatar size="xl" :src="face('#0b7a75')" name="Deniz Şahin">
    <template #badge>
      <MIcon name="verified" fill class="text-info" label="Verified" />
    </template>
  </MAvatar>
  <MAvatar size="xl" radius="md" icon="deployed_code" color="primary" alt="muz-ui">
    <template #badge>
      <MAvatar :src="face('#b3541e')" name="Grace Hopper" />
    </template>
  </MAvatar>
</template>
