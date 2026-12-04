<script setup lang="ts">
import { computed, ref } from 'vue'

const status = ref<string[]>(['Active'])
const label = computed(() => status.value.length
  ? `Status: ${status.value.join(', ')}`
  : 'Status')
</script>

<template>
  <MPopover title="Status" align="start">
    <template #trigger>
      <MChip :label="label" :active="status.length > 0" trailing-icon="arrow_drop_down" />
    </template>
    <MCheckboxGroup
      v-model="status"
      aria-label="Status"
      size="sm"
      :options="[{ value: 'Active', label: 'Active' }, { value: 'Paused', label: 'Paused' }, { value: 'Archived', label: 'Archived' }]"
    />
  </MPopover>
</template>
