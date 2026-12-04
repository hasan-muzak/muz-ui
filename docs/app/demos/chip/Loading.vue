<script setup lang="ts">
import { ref } from 'vue'

const channels = ref(['email'])
const saving = ref(false)

async function save(): Promise<void> {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 1200))
  saving.value = false
}
</script>

<template>
  <MChip icon="sync" label="Syncing" loading />
  <MChip label="Removing" removable loading />
  <MChipGroup
    v-model="channels"
    multiple
    label="Saved on every change"
    :loading="saving"
    :options="[{ value: 'email', label: 'Email', icon: 'mail' }, { value: 'slack', label: 'Slack', icon: 'chat' }, { value: 'sms', label: 'SMS', icon: 'sms' }]"
    @update:model-value="save"
  />
</template>
