<script setup lang="ts">
import type { FilterDefinition, FilterValues } from '@badelellc/ui'
import { filtersFromQuery, filtersToQuery } from '@badelellc/ui'
import { computed, ref } from 'vue'

const filters: FilterDefinition[] = [
  {
    key: 'payment',
    label: 'Payment',
    type: 'custom',
    default: 'all',
    format: (value: string) => value === 'paid'
      ? 'Paid'
      : 'Unpaid',
  },
  {
    key: 'store',
    label: 'Store',
    type: 'select',
    options: ['Amsterdam', 'Berlin', 'Istanbul'],
  },
]
// As a router would give it: `?payment=unpaid&store=Berlin`.
const values = ref<FilterValues>(filtersFromQuery(filters, { payment: 'unpaid', store: 'Berlin' }))
const query = computed(() => new URLSearchParams(filtersToQuery(filters, values.value) as Record<string, string>).toString())
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MFilters v-model="values" :filters="filters">
      <template #filter-payment="{ value, update }">
        <MChipGroup
          :model-value="value as string"
          :options="[{ value: 'all', label: 'All' }, { value: 'paid', label: 'Paid' }, { value: 'unpaid', label: 'Unpaid' }]"
          aria-label="Payment"
          @update:model-value="update"
        />
      </template>
    </MFilters>
    <code class="text-xs text-on-surface-variant">?{{ query }}</code>
  </div>
</template>
