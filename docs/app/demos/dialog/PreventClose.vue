<script setup lang="ts">
import type { DialogCloseEvent } from '@badelellc/ui'
import { ref } from 'vue'

const text = ref('Draft')
const asking = ref(false)
const open = ref(false)

function onClose(event: DialogCloseEvent) {
  if (text.value !== 'Draft') {
    event.preventDefault()
    asking.value = true
  }
}
function discard() {
  text.value = 'Draft'
  asking.value = false
  open.value = false
}
</script>

<template>
  <MDialog v-model:open="open" title="Edit note" closable @close="onClose">
    <template #trigger>
      <MButton variant="outlined">
        Edit note
      </MButton>
    </template>
    <textarea v-model="text" aria-label="Note" rows="3" class="w-full rounded-sm border border-outline px-2 py-1.5" />

    <MDialog v-model:open="asking" role="alertdialog" size="sm" title="Discard your changes?">
      <template #actions="{ close }">
        <MButton @click="close">
          Keep editing
        </MButton>
        <MButton variant="filled" color="error" @click="discard">
          Discard
        </MButton>
      </template>
    </MDialog>
  </MDialog>
</template>
