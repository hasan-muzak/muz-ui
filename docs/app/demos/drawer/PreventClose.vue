<script setup lang="ts">
import type { DrawerCloseEvent } from '@badelellc/ui'
import { ref } from 'vue'

const reason = ref('')

function onClose(event: DrawerCloseEvent) {
  reason.value = event.detail.reason
  if (event.detail.reason !== 'action')
    event.preventDefault()
}
</script>

<template>
  <MDrawer title="Only Done closes me" side="bottom" closable @close="onClose">
    <template #trigger>
      <MButton variant="outlined">
        Open
      </MButton>
    </template>
    Last request: {{ reason || 'none' }}
    <template #actions="{ close }">
      <MButton variant="filled" @click="close">
        Done
      </MButton>
    </template>
  </MDrawer>
</template>
