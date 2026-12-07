import type { FilterDefinition } from '@badelellc/ui'

export interface Invoice {
  id: string
  customer: string
  status: 'paid' | 'open' | 'overdue' | 'void'
  amount: number
  issued: string
}

export const invoices: Invoice[] = [
  {
    id: 'INV-2041',
    customer: 'Acme',
    status: 'paid',
    amount: 1280,
    issued: '2026-11-03',
  },
  {
    id: 'INV-2042',
    customer: 'Globex',
    status: 'open',
    amount: 640,
    issued: '2026-11-05',
  },
  {
    id: 'INV-2043',
    customer: 'Initech',
    status: 'overdue',
    amount: 2150,
    issued: '2026-10-21',
  },
  {
    id: 'INV-2044',
    customer: 'Acme',
    status: 'paid',
    amount: 320,
    issued: '2026-11-12',
  },
  {
    id: 'INV-2045',
    customer: 'Umbrella',
    status: 'void',
    amount: 90,
    issued: '2026-11-14',
  },
  {
    id: 'INV-2046',
    customer: 'Globex',
    status: 'paid',
    amount: 4800,
    issued: '2026-11-18',
  },
  {
    id: 'INV-2047',
    customer: 'Initech',
    status: 'open',
    amount: 760,
    issued: '2026-11-22',
  },
  {
    id: 'INV-2048',
    customer: 'Hooli',
    status: 'overdue',
    amount: 1540,
    issued: '2026-10-30',
  },
  {
    id: 'INV-2049',
    customer: 'Acme',
    status: 'open',
    amount: 210,
    issued: '2026-11-28',
  },
  {
    id: 'INV-2050',
    customer: 'Hooli',
    status: 'paid',
    amount: 3300,
    issued: '2026-12-01',
  },
]

const count = (status: Invoice['status']): number => invoices.filter(invoice => invoice.status === status).length

export const invoiceFilters: FilterDefinition[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      {
        value: 'paid',
        label: 'Paid',
        count: count('paid'),
      },
      {
        value: 'open',
        label: 'Open',
        count: count('open'),
      },
      {
        value: 'overdue',
        label: 'Overdue',
        count: count('overdue'),
      },
      {
        value: 'void',
        label: 'Void',
        count: count('void'),
      },
    ],
  },
  {
    key: 'customer',
    label: 'Customer',
    type: 'select',
    // A dropdown, though five would fit in sight.
    control: 'select',
    placeholder: 'Any customer',
    options: [
      'Acme',
      'Globex',
      'Hooli',
      'Initech',
      'Umbrella',
    ],
  },
  {
    key: 'amount',
    label: 'Amount',
    type: 'numberrange',
    prefix: '$',
    min: 0,
    step: 50,
  },
  { key: 'issued', label: 'Issued', type: 'daterange' },
  {
    key: 'large',
    label: 'Large invoices only',
    type: 'boolean',
    placeholder: 'Over $1,000',
    description: 'Hides everything below $1,000.',
  },
]
