<script setup lang="ts">
import { ref } from 'vue'

const channels = ref(['email'])
const options = [
  { value: 'email', label: 'Email', description: 'Sent to the owner.' },
  { value: 'slack', label: 'Slack', description: 'Posted to #alerts.' },
  {
    value: 'sms',
    label: 'SMS',
    description: 'Needs a phone number.',
    disabled: true,
  },
]
</script>

<template>
  <MCheckboxGroup
    v-model="channels"
    label="Notify me by"
    description="For incidents only."
    :options="options"
  />
  <p class="text-xs text-on-surface-variant">
    {{ channels }}
  </p>
</template>
