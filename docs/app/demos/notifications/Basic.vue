<script setup lang="ts">
import { notes } from './notes'

const items = ref(notes())
/** The box marks them read at once; here the app keeps it, as a server would. */
function read(ids: (string | number)[]) {
  for (const item of items.value) {
    if (ids.includes(item.id))
      item.unread = false
  }
}
</script>

<template>
  <div class="flex w-full items-center justify-between rounded-md border border-outline-variant px-4 py-2">
    <span class="text-sm font-medium">Acme</span>
    <MNotifications :items="items" @read="read" />
  </div>
</template>
