<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(['INV-102'])
const rows = [
  { id: 'INV-101', amount: '$24.00' },
  { id: 'INV-102', amount: '$118.50' },
  { id: 'INV-103', amount: '$9.00' },
]
</script>

<template>
  <table class="w-full max-w-sm text-start text-xs">
    <thead>
      <tr class="border-b border-outline-variant">
        <th class="w-8 py-2">
          <MCheckbox
            size="sm"
            aria-label="Select all invoices"
            :model-value="selected.length === rows.length"
            :indeterminate="selected.length > 0 && selected.length < rows.length"
            @update:model-value="selected = $event ? rows.map(row => row.id) : []"
          />
        </th>
        <th class="text-start font-medium">
          Invoice
        </th>
        <th class="text-end font-medium">
          Amount
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row.id" class="border-b border-outline-variant">
        <td class="py-2">
          <MCheckbox v-model="selected" size="sm" :value="row.id" :aria-label="`Select ${row.id}`" />
        </td>
        <td>{{ row.id }}</td>
        <td class="text-end tabular-nums">
          {{ row.amount }}
        </td>
      </tr>
    </tbody>
  </table>
</template>
