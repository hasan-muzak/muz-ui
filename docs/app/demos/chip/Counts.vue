<script setup lang="ts">
import { ref } from 'vue'

const levels = ref(['error'])
const options = [
  {
    value: 'error',
    label: 'Errors',
    icon: 'error',
    count: 12,
  },
  {
    value: 'warning',
    label: 'Warnings',
    icon: 'warning',
    count: 48,
  },
  {
    value: 'info',
    label: 'Info',
    icon: 'info',
    count: 1204,
  },
]
</script>

<template>
  <MChipGroup v-model="levels" multiple aria-label="Level" :options="options">
    <template #optionTrailing="{ option }">
      <MBadge size="sm" color="neutral" :label="String(option.count)" />
    </template>
  </MChipGroup>
</template>
