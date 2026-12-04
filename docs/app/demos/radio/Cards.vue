<script setup lang="ts">
import { ref } from 'vue'

const plan = ref('pro')
const options = [
  { value: 'free', label: 'Free', price: '$0' },
  {
    value: 'pro',
    label: 'Pro',
    badge: 'Popular',
    price: '$20',
  },
  { value: 'team', label: 'Team', price: '$45' },
]
</script>

<template>
  <MRadioGroup
    v-model="plan"
    class="w-full"
    label="Plan"
    variant="card"
    control-position="end"
    :columns="3"
    :options="options"
  >
    <template #optionDescription="{ option }">
      <span class="text-title-lg text-on-surface">{{ option.price }}</span> a month
    </template>
  </MRadioGroup>
</template>
