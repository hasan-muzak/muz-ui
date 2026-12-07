<script setup lang="ts">
import type { FilterValues, NumberRange } from '@badelellc/ui'
import { computed, ref } from 'vue'
import { invoiceFilters, invoices } from './invoices'

const values = ref<FilterValues>({
  status: ['open', 'overdue'],
})

const rows = computed(() => invoices.filter((invoice) => {
  const { status, customer, amount, issued, large } = values.value as {
    status?: string[]
    customer?: string
    amount?: NumberRange
    issued?: [string, string]
    large?: boolean
  }
  return (!status || status.includes(invoice.status))
    && (!customer || invoice.customer === customer)
    && (amount?.min == null || invoice.amount >= amount.min)
    && (amount?.max == null || invoice.amount <= amount.max)
    && (!issued || (invoice.issued >= issued[0] && invoice.issued <= issued[1]))
    && (!large || invoice.amount > 1000)
}))

const columns = [
  { key: 'id', label: 'Invoice' },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  {
    key: 'amount',
    label: 'Amount',
    align: 'end' as const,
    format: (value: number) => `$${value.toLocaleString('en')}`,
  },
]
</script>

<template>
  <MCard class="w-full" flush>
    <div class="p-4 pb-2">
      <MFilters v-model="values" :filters="invoiceFilters" :results="rows.length" />
    </div>
    <MTable
      :rows="rows"
      :columns="columns"
      label="Invoices"
      empty-text="No invoices match"
      empty-description="Try fewer filters, or clear them."
    >
      <template #empty-actions>
        <MButton size="sm" variant="outlined" @click="values = {}">
          Clear filters
        </MButton>
      </template>
    </MTable>
  </MCard>
</template>
