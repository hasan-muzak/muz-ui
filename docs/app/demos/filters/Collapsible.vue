<script setup lang="ts">
import type { FilterDefinition, FilterValues } from '@badelellc/ui'
import { ref } from 'vue'

const filters: FilterDefinition[] = [
  {
    key: 'method',
    label: 'Payment method',
    type: 'multiselect',
    options: ['Card', 'Bank transfer', 'Wallet'],
  },
  {
    key: 'processor',
    label: 'Processor',
    type: 'select',
    options: ['Acme Pay', 'Globex Payments', 'Initech Billing'],
  },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      'Settled',
      'Partially settled',
      'Disputed',
      'Refunded',
      'Voided',
    ],
  },
  {
    key: 'currency',
    label: 'Currency',
    type: 'multiselect',
    placeholder: 'Find a currency',
    options: [
      'EUR',
      'GBP',
      'USD',
      'JPY',
      'CHF',
      'CAD',
      'AUD',
      'SEK',
      'NOK',
      'DKK',
      'TRY',
    ],
  },
  { key: 'created', label: 'Created', type: 'daterange' },
]
const values = ref<FilterValues>({
  status: [
    'Settled',
    'Partially settled',
    'Disputed',
    'Refunded',
  ],
  currency: ['GBP'],
})
</script>

<template>
  <MFilters v-model="values" :filters="filters" collapsible class="w-full" />
</template>
