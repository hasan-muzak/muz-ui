import type { SiteNavItem } from '@muz/ui'

/** The entries of Acme's site, shared by the demos. Everything here is made up. */
export const items: SiteNavItem[] = [
  {
    label: 'Products',
    value: 'products',
    icon: 'deployed_code',
    layout: 'featured',
    groups: [
      {
        label: 'Platform',
        links: [
          {
            label: 'Compute',
            description: 'Containers that start in milliseconds.',
            icon: 'memory',
            href: '#compute',
          },
          {
            label: 'Storage',
            description: 'Objects and files, close to your users.',
            icon: 'database',
            href: '#storage',
          },
          {
            label: 'Queues',
            description: 'Work that runs later, exactly once.',
            icon: 'stacks',
            href: '#queues',
          },
          {
            label: 'Search',
            description: 'Full text and vectors in one index.',
            icon: 'search',
            href: '#search',
            badge: 'New',
          },
        ],
      },
      {
        label: 'Developers',
        links: [
          {
            label: 'Edge functions',
            description: 'Code that runs in every region.',
            icon: 'bolt',
            href: '#functions',
          },
          {
            label: 'Observability',
            description: 'Logs, traces and metrics together.',
            icon: 'monitoring',
            href: '#observability',
          },
          {
            label: 'Workflows',
            description: 'Steps that retry and wait for you.',
            icon: 'account_tree',
            href: '#workflows',
          },
          {
            label: 'Secrets',
            description: 'Keys and tokens, rotated for you.',
            icon: 'key',
            href: '#secrets',
          },
        ],
      },
    ],
    featured: {
      title: 'Acme Cloud 3.0',
      description: 'Faster builds, regional storage and a new dashboard.',
      label: 'Read the launch notes',
      icon: 'rocket_launch',
      href: '#launch',
    },
    footer: {
      label: 'Build with',
      links: [
        { label: 'API reference', href: '#api' },
        { label: 'SDKs', href: '#sdks' },
        { label: 'CLI', href: '#cli' },
        { label: 'Status', href: 'https://status.example.com', external: true },
      ],
    },
  },
  {
    label: 'Solutions',
    value: 'solutions',
    icon: 'lightbulb',
    groups: [
      {
        label: 'Use cases',
        links: [
          {
            label: 'AI agents',
            description: 'Tools and memory for agents.',
            icon: 'smart_toy',
            href: '#agents',
          },
          {
            label: 'E-commerce',
            description: 'Shops that stay up on launch day.',
            icon: 'storefront',
            href: '#shops',
          },
          {
            label: 'Media',
            description: 'Video and images at any size.',
            icon: 'movie',
            href: '#media',
          },
        ],
      },
      {
        label: 'Teams',
        links: [
          {
            label: 'Startups',
            description: 'Credits for your first year.',
            icon: 'rocket',
            href: '#startups',
          },
          {
            label: 'Enterprise',
            description: 'Single sign-on, audit logs, support.',
            icon: 'domain',
            href: '#enterprise',
          },
          {
            label: 'Agencies',
            description: 'One account for every client.',
            icon: 'groups',
            href: '#agencies',
          },
        ],
      },
    ],
    featured: {
      title: 'How a retailer cut costs by 40%',
      description: 'Its checkout moved to Acme in a weekend.',
      label: 'Read the story',
      icon: 'trending_down',
      href: '#story',
    },
  },
  {
    label: 'Resources',
    value: 'resources',
    icon: 'menu_book',
    links: [
      { label: 'Documentation', icon: 'description', href: '#docs' },
      { label: 'Guides', icon: 'school', href: '#guides' },
      { label: 'Changelog', icon: 'history', href: '#changelog' },
      {
        label: 'Community',
        icon: 'forum',
        href: 'https://community.example.com',
        external: true,
      },
    ],
  },
  { label: 'Enterprise', icon: 'domain', href: '#enterprise' },
  {
    label: 'Pricing',
    icon: 'sell',
    href: '#pricing',
    active: true,
  },
]

/** Four entries, which fit beside two buttons in a demo of the docs. */
export const shortItems: SiteNavItem[] = items.filter(item => item.label !== 'Enterprise')

/** The same entries with the products as a grid of tiles. */
export const gridItems: SiteNavItem[] = items.map(item => item.value === 'products'
  ? { ...item, layout: 'grid' }
  : item)
