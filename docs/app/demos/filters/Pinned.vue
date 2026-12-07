<script setup lang="ts">
import type { FilterDefinition, FilterValues } from '@badelellc/ui'
import { ref } from 'vue'

const filters: FilterDefinition[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    pinned: true,
    options: [
      { value: 'active', label: 'Active', count: 128 },
      { value: 'paused', label: 'Paused', count: 12 },
      { value: 'deleted', label: 'Deleted', count: 0 },
    ],
  },
  {
    key: 'region',
    label: 'Region',
    type: 'multiselect',
    pinned: true,
    options: [
      'Europe',
      'North America',
      'Asia Pacific',
      'South America',
    ],
  },
  {
    key: 'name',
    label: 'Name',
    type: 'text',
    placeholder: 'Contains',
  },
  {
    key: 'requests',
    label: 'Requests',
    type: 'numberrange',
    suffix: '/s',
  },
]
const values = ref<FilterValues>({})
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MFilters v-model="values" :filters="filters" mode="instant" />
    <code class="text-xs text-on-surface-variant">{{ JSON.stringify(values) }}</code>
  </div>
</template>
