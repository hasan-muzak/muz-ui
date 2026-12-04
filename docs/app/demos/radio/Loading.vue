<script setup lang="ts">
import { ref } from 'vue'

const role = ref('editor')
const saving = ref(false)

async function save(): Promise<void> {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 1200))
  saving.value = false
}
</script>

<template>
  <MRadioGroup
    v-model="role"
    label="Saved on every change"
    :loading="saving"
    :options="[{ value: 'viewer', label: 'Viewer' }, { value: 'editor', label: 'Editor' }, { value: 'admin', label: 'Admin' }]"
    @update:model-value="save"
  />
</template>
