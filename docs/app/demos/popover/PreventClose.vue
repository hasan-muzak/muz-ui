<script setup lang="ts">
import type { PopoverCloseEvent } from '@badelellc/ui'
import { ref } from 'vue'

const reason = ref('')

function onClose(event: PopoverCloseEvent) {
  reason.value = event.detail.reason
  if (event.detail.reason === 'outside')
    event.preventDefault()
}
</script>

<template>
  <MPopover title="Stays when you press outside" @close="onClose">
    <template #trigger>
      <MButton variant="outlined">
        Open
      </MButton>
    </template>
    Last request: {{ reason || 'none' }}
  </MPopover>
</template>
