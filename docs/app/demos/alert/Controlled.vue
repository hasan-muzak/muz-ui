<script setup lang="ts">
const open = ref(true)
const log = ref('open')
</script>

<template>
  <MAlert
    v-model:open="open"
    closable
    title="Controlled by v-model:open"
    description="Close it here or with the button below."
    @close="log = 'close: asked to close'"
    @closed="log = 'closed: animation finished'"
  />
  <MButton variant="outlined" @click="open = !open">
    {{ open ? 'Hide' : 'Show' }} the alert
  </MButton>
  <code>{{ log }}</code>
</template>
