<script setup lang="ts">
const link = 'https://acme.dev/join/8f3k'
</script>

<template>
  <MTextField label="Invite link" readonly :model-value="link" class="w-full max-w-xs">
    <template #trailing>
      <MCopyButton :value="link" label="Copy the link" />
    </template>
  </MTextField>
</template>
