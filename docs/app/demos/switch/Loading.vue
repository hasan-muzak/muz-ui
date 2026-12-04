<script setup lang="ts">
import { ref } from 'vue'

const enabled = ref(false)
const saving = ref(false)

async function save(): Promise<void> {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 1200))
  saving.value = false
}
</script>

<template>
  <MSwitch label="Saving" loading />
  <MSwitch label="Saving" loading :model-value="true" />
  <MSwitch v-model="enabled" label="Press to save" :loading="saving" @update:model-value="save" />
</template>
