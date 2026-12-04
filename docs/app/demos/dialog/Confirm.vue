<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const deleting = ref(false)

async function remove() {
  deleting.value = true
  await new Promise(resolve => setTimeout(resolve, 1200))
  deleting.value = false
  open.value = false
}
</script>

<template>
  <MDialog
    v-model:open="open"
    role="alertdialog"
    size="sm"
    icon="delete"
    color="error"
    title="Delete this project?"
    description="Its files and history are removed for everyone. This cannot be undone."
    :dismissible="!deleting"
  >
    <template #trigger>
      <MButton color="error" variant="tonal" icon="delete">
        Delete project
      </MButton>
    </template>
    <template #actions="{ close }">
      <MButton :disabled="deleting" @click="close">
        Cancel
      </MButton>
      <MButton variant="filled" color="error" :loading="deleting" @click="remove">
        Delete
      </MButton>
    </template>
  </MDialog>
</template>
