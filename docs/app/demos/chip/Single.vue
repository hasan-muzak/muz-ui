<script setup lang="ts">
import { ref } from 'vue'

const period = ref('7d')
const priority = ref<string>()
</script>

<template>
  <MChipGroup
    v-model="period"
    required
    label="Period"
    variant="tonal"
    :checked-icon="false"
    :options="[{ value: '24h', label: '24 hours' }, { value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }, { value: '12m', label: '12 months' }]"
  />
  <MChipGroup
    v-model="priority"
    label="Priority"
    :options="[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]"
  />
</template>
