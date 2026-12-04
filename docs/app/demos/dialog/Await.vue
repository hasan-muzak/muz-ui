<script setup lang="ts">
import { useConfirmDialog } from '@vueuse/core'
import { ref } from 'vue'

const { isRevealed, reveal, confirm, cancel } = useConfirmDialog()
const result = ref('')

async function publish() {
  const { isCanceled } = await reveal()
  result.value = isCanceled ? 'Not published.' : 'Published.'
}
</script>

<template>
  <MButton @click="publish">
    Publish
  </MButton>
  <span>{{ result }}</span>
  <MDialog :open="isRevealed" size="sm" title="Publish now?" description="Subscribers are notified." @close="cancel()">
    <template #actions="{ close }">
      <MButton @click="close">
        Not yet
      </MButton>
      <MButton variant="filled" @click="confirm()">
        Publish
      </MButton>
    </template>
  </MDialog>
</template>
