<script setup lang="ts">
const open = ref(true)
const saving = ref(false)

// Keep the alert until the server has recorded the dismissal.
function dismiss(event: Event): void {
  event.preventDefault()
  saving.value = true
  setTimeout(() => {
    saving.value = false
    open.value = false
  }, 1200)
}
</script>

<template>
  <MAlert v-model:open="open" color="warning" title="Two-factor authentication is off" description="Dismissing this is recorded in the audit log." @close="dismiss">
    <template #actions="{ close }">
      <MButton variant="filled">
        Turn on
      </MButton>
      <MButton :loading="saving" @click="close">
        Dismiss
      </MButton>
    </template>
  </MAlert>
  <MButton v-if="!open" variant="text" icon="restart_alt" @click="open = true">
    Show again
  </MButton>
</template>
