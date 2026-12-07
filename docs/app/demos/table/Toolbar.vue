<script setup lang="ts">
import type { FilterDefinition, FilterValues, TableKey } from '@badelellc/ui'
import { computed, ref } from 'vue'

interface Invoice {
  id: string
  customer: string
  email: string
  status: 'Paid' | 'Open' | 'Overdue'
  amount: number
}

const customers = [
  'Acme',
  'Globex',
  'Initech',
  'Umbrella',
  'Hooli',
  'Stark',
]
const statuses: Invoice['status'][] = ['Paid', 'Open', 'Overdue', 'Paid']
const invoices = ref<Invoice[]>(Array.from({ length: 23 }, (_, i) => ({
  id: `INV-${2041 + i}`,
  customer: customers[i % customers.length]!,
  email: `billing@${customers[i % customers.length]!.toLowerCase()}.example.com`,
  status: statuses[(i * 7) % statuses.length]!,
  amount: 120 + ((i * 397) % 4800),
})))

const filters: FilterDefinition[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: ['Paid', 'Open', 'Overdue'],
  },
  {
    key: 'customer',
    label: 'Customer',
    type: 'select',
    options: customers,
  },
]
const values = ref<FilterValues>({})
const rows = computed(() => invoices.value.filter((invoice) => {
  const { status, customer } = values.value as { status?: string[], customer?: string }
  return (!status || status.includes(invoice.status)) && (!customer || invoice.customer === customer)
}))

const columns = [
  { key: 'id', label: 'Invoice', hideable: false },
  { key: 'customer', label: 'Customer' },
  { key: 'email', label: 'Email', hidden: true },
  { key: 'status', label: 'Status' },
  {
    key: 'amount',
    label: 'Amount',
    align: 'end' as const,
    searchable: false,
    format: (value: number) => `$${value.toLocaleString('en')}`,
  },
]

const search = ref('')
const selected = ref<TableKey[]>([])

function markPaid(keys: TableKey[], clear: () => void): void {
  for (const invoice of invoices.value) {
    if (keys.includes(invoice.id))
      invoice.status = 'Paid'
  }
  clear()
}
function remove(keys: TableKey[], clear: () => void): void {
  invoices.value = invoices.value.filter(invoice => !keys.includes(invoice.id))
  clear()
}
</script>

<template>
  <MCard flush class="w-full">
    <MTable
      v-model:search="search"
      v-model:selected="selected"
      :rows="rows"
      :columns="columns"
      :page-size="5"
      label="Invoices"
      selectable
      searchable
      column-picker
      sortable
      empty-text="No invoices match"
      empty-description="Try other words, or fewer filters."
    >
      <template #toolbar>
        <MFilters v-model="values" :filters="filters" />
      </template>
      <template #toolbar-actions>
        <MButton variant="outlined" size="sm" icon="download">
          Export
        </MButton>
        <MButton size="sm" icon="add">
          New invoice
        </MButton>
      </template>
      <template #bulk-actions="{ selected: keys, clear }">
        <MButton variant="text" size="sm" icon="check" @click="markPaid(keys, clear)">
          Mark as paid
        </MButton>
        <MButton variant="text" size="sm" icon="download">
          Export
        </MButton>
        <MButton variant="text" size="sm" icon="delete" color="error" @click="remove(keys, clear)">
          Delete
        </MButton>
      </template>
      <template #empty-actions>
        <MButton size="sm" variant="outlined" @click="search = ''; values = {}">
          Clear search and filters
        </MButton>
      </template>
    </MTable>
  </MCard>
</template>
