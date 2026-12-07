import type { ListEntry, NavigationAccount, SidebarSection } from '@badelellc/ui'

/** A made-up app for the sidebar demos: four parts, each with its own rows. */
export const sections: SidebarSection[] = [
  {
    label: 'Analyze',
    icon: 'monitoring',
    items: [
      { title: 'Overview', icon: 'home', value: 'overview' },
      {
        type: 'group',
        label: 'Monitor',
        collapsible: true,
        items: [
          { title: 'Live events', icon: 'sensors', value: 'live' },
          {
            title: 'Getting started',
            icon: 'flag',
            value: 'start',
            trailing: '3/6',
          },
        ],
      },
      {
        type: 'group',
        label: 'Reports',
        collapsible: true,
        items: [
          { title: 'Reports', icon: 'bar_chart', value: 'reports' },
          { title: 'Dashboards', icon: 'dashboard_customize', value: 'dashboards' },
          { title: 'Retention', icon: 'stacked_line_chart', value: 'retention' },
          { title: 'Revenue', icon: 'payments', value: 'revenue' },
        ],
      },
      {
        type: 'group',
        label: 'Sources',
        collapsible: true,
        open: false,
        items: [
          {
            title: 'Campaigns',
            icon: 'campaign',
            value: 'campaigns',
            items: [
              { title: 'Active', value: 'campaigns-active' },
              { title: 'Archived', value: 'campaigns-archived' },
            ],
          },
          { title: 'Links', icon: 'link', value: 'links' },
        ],
      },
    ],
  },
  {
    label: 'Protect',
    icon: 'verified_user',
    badge: 2,
    items: [
      {
        title: 'Threats',
        icon: 'gpp_maybe',
        value: 'threats',
        trailing: '2',
      },
      { title: 'Rules', icon: 'rule', value: 'rules' },
      { title: 'Blocked traffic', icon: 'block', value: 'blocked' },
    ],
  },
  {
    label: 'Develop',
    icon: 'terminal',
    items: [
      { title: 'API keys', icon: 'key', value: 'keys' },
      { title: 'Webhooks', icon: 'webhook', value: 'webhooks' },
      { title: 'Logs', icon: 'receipt_long', value: 'logs' },
    ],
  },
  {
    label: 'Settings',
    icon: 'settings',
    end: true,
    items: [
      { title: 'Members', icon: 'group', value: 'members' },
      { title: 'Billing', icon: 'credit_card', value: 'billing' },
      { title: 'General', icon: 'tune', value: 'general' },
    ],
  },
]

/** One list, for an app without sections. */
export const items: ListEntry[] = [
  { title: 'Home', icon: 'home', value: 'home' },
  {
    title: 'Recent',
    icon: 'history',
    value: 'recent',
    items: [
      { title: 'Checkout service', value: 'checkout' },
      { title: 'Search worker', value: 'search' },
    ],
  },
  { title: 'Domains', icon: 'language', value: 'domains' },
  {
    type: 'group',
    label: 'Build',
    items: [
      {
        title: 'Compute',
        icon: 'memory',
        value: 'compute',
        open: true,
        items: [
          { title: 'Workers', value: 'workers' },
          { title: 'Observability', value: 'observability' },
          { title: 'Queues', value: 'queues' },
          { title: 'Cron jobs', value: 'cron', trailing: 'Beta' },
        ],
      },
      { title: 'Storage', icon: 'database', value: 'storage' },
      { title: 'AI', icon: 'auto_awesome', value: 'ai' },
    ],
  },
  {
    type: 'group',
    label: 'Protect',
    items: [
      { title: 'Firewall', icon: 'security', value: 'firewall' },
      { title: 'Certificates', icon: 'verified', value: 'certificates' },
    ],
  },
]

/** Who is signed in. Made up. */
export const account: NavigationAccount = {
  name: 'Ada Lovelace',
  description: 'ada@example.com',
  items: [
    { title: 'Profile', icon: 'person', value: 'profile' },
    { title: 'Appearance', icon: 'dark_mode', value: 'appearance' },
    { type: 'divider' },
    { title: 'Sign out', icon: 'logout', value: 'sign-out' },
  ],
}
