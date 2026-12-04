<script setup lang="ts">
import { ref } from 'vue'

const live = ref(false)
const open = ref(false)
const asking = ref(false)

function change(value: boolean): void {
  // Not written to `live` yet, so the switch stays where it is.
  asking.value = open.value = value
  if (!value)
    live.value = false
}
</script>

<template>
  <MSwitch :model-value="live" label="Live mode" :loading="asking" @update:model-value="change" />
  <MDialog v-model:open="open" title="Go live?" description="Customers will be charged." @closed="asking = false">
    <template #actions="{ close }">
      <MButton @click="close()">Cancel</MButton>
      <MButton variant="filled" @click="live = true; close()">Go live</MButton>
    </template>
  </MDialog>
</template>
