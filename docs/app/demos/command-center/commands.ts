import type { CommandGroup } from '@badelellc/ui'

/** Made-up commands of a made-up app. */
export const quick: CommandGroup = {
  label: 'Quick actions',
  layout: 'tiles',
  idle: true,
  items: [
    {
      label: 'Invoice',
      description: 'New invoice',
      icon: 'receipt_long',
      value: 'new-invoice',
    },
    {
      label: 'Customer',
      description: 'Add someone',
      icon: 'person_add',
      value: 'new-customer',
      color: 'tertiary',
    },
    {
      label: 'Report',
      description: 'Export data',
      icon: 'download',
      value: 'export',
      color: 'success',
    },
    {
      label: 'Invite',
      description: 'Your team',
      icon: 'group_add',
      value: 'invite',
      color: 'warning',
    },
  ],
}

export const recent: CommandGroup = {
  label: 'Recent',
  idle: true,
  items: [
    {
      label: 'Invoice INV-2041',
      description: 'Paid yesterday',
      icon: 'history',
      value: 'inv-2041',
    },
    {
      label: 'Grace Hopper',
      description: 'grace@example.com',
      avatar: { name: 'Grace Hopper' },
      value: 'grace',
    },
  ],
}

export const pages: CommandGroup = {
  label: 'Pages',
  value: 'pages',
  icon: 'web',
  items: [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      value: 'dashboard',
      shortcut: 'g d',
    },
    {
      label: 'Invoices',
      icon: 'receipt_long',
      value: 'invoices',
      keywords: ['billing', 'payments'],
      shortcut: 'g i',
    },
    {
      label: 'Customers',
      icon: 'group',
      value: 'customers',
      badge: 12,
    },
    { label: 'Reports', icon: 'bar_chart', value: 'reports' },
    {
      label: 'Audit log',
      icon: 'policy',
      value: 'audit',
      disabled: true,
    },
  ],
}

export const people: CommandGroup = {
  label: 'People',
  value: 'people',
  icon: 'person',
  max: 3,
  items: [
    {
      label: 'Ada Lovelace',
      description: 'ada@example.com',
      avatar: { name: 'Ada Lovelace' },
      value: 'ada',
    },
    {
      label: 'Grace Hopper',
      description: 'grace@example.com',
      avatar: { name: 'Grace Hopper' },
      value: 'grace',
    },
    {
      label: 'Alan Turing',
      description: 'alan@example.com',
      avatar: { name: 'Alan Turing' },
      value: 'alan',
    },
    {
      label: 'Katherine Johnson',
      description: 'katherine@example.com',
      avatar: { name: 'Katherine Johnson' },
      value: 'katherine',
    },
    {
      label: 'Edsger Dijkstra',
      description: 'edsger@example.com',
      avatar: { name: 'Edsger Dijkstra' },
      value: 'edsger',
    },
  ],
}

export const settings: CommandGroup = {
  label: 'Settings',
  value: 'settings',
  icon: 'settings',
  items: [
    {
      label: 'Billing',
      description: 'Plan, cards and invoices',
      icon: 'credit_card',
      color: 'primary',
      placeholder: 'Search billing',
      items: [
        {
          label: 'Change plan',
          icon: 'upgrade',
          value: 'plan',
          badge: 'Pro',
        },
        { label: 'Payment methods', icon: 'credit_card', value: 'cards' },
        { label: 'Billing address', icon: 'home_work', value: 'address' },
        { label: 'Tax IDs', icon: 'badge', value: 'tax' },
      ],
    },
    {
      label: 'Notifications',
      description: 'Email, push and digests',
      icon: 'notifications',
      color: 'tertiary',
      groups: [
        {
          label: 'Email',
          items: [
            { label: 'Weekly digest', icon: 'mail', value: 'digest' },
            { label: 'Invoice receipts', icon: 'mail', value: 'receipts' },
          ],
        },
        {
          label: 'Push',
          items: [
            { label: 'Mentions', icon: 'alternate_email', value: 'mentions' },
          ],
        },
      ],
    },
    {
      label: 'Security',
      description: 'Passwords, keys and sessions',
      icon: 'shield',
      color: 'warning',
      value: 'security',
    },
  ],
}

export const actions: CommandGroup = {
  label: 'Actions',
  value: 'actions',
  icon: 'bolt',
  items: [
    {
      label: 'Create invoice',
      icon: 'add',
      value: 'new-invoice',
      shortcut: 'mod+i',
    },
    {
      label: 'Switch theme',
      icon: 'contrast',
      value: 'theme',
      shortcut: 'mod+shift+l',
      keepOpen: true,
    },
    { label: 'Sign out', icon: 'logout', value: 'sign-out' },
  ],
}

export const groups: CommandGroup[] = [
  recent,
  pages,
  people,
  settings,
  actions,
]
