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
  <MCheckbox label="Saving" loading />
  <MCheckbox label="Saving" loading :model-value="true" />
  <MCheckboxGroup
    v-model="channels"
    label="Saved on every change"
    :loading="saving"
    :options="[{ value: 'email', label: 'Email' }, { value: 'slack', label: 'Slack' }, { value: 'sms', label: 'SMS' }]"
    @update:model-value="save"
  />
</template>
