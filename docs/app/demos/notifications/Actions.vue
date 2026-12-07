<script setup lang="ts">
import type { NotificationAction, NotificationItem } from '@badelellc/ui'
import { notes } from './notes'

const items = notes()
const opened = ref<string | number | null>(1)
const last = ref('')
function act(action: NotificationAction, item: NotificationItem) {
  last.value = `${action.label} on "${item.title}"`
  opened.value = null
}
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MNotifications v-model:opened="opened" :items="items" inline :ui="{ root: 'max-h-96' }" @action="act" />
    <p class="text-sm text-on-surface-variant">
      {{ last ? `Pressed: ${last}` : 'Press a button of the opened notification.' }}
    </p>
  </div>
</template>
