import type { TreeProps } from '@badelellc/ui'

export type TreeEntry = NonNullable<TreeProps['items']>[number]

/** A small project, the same on the server and in the browser. */
export const files: TreeEntry[] = [
  {
    value: 'app',
    label: 'app',
    icon: 'folder',
    children: [
      {
        value: 'components',
        label: 'components',
        icon: 'folder',
        children: [
          { value: 'header', label: 'AppHeader.vue', icon: 'description' },
          { value: 'sidebar', label: 'AppSidebar.vue', icon: 'description' },
          { value: 'chart', label: 'RevenueChart.vue', icon: 'description' },
        ],
      },
      {
        value: 'pages',
        label: 'pages',
        icon: 'folder',
        badge: 4,
        children: [
          { value: 'index', label: 'index.vue', icon: 'description' },
          { value: 'billing', label: 'billing.vue', icon: 'description' },
          { value: 'settings', label: 'settings.vue', icon: 'description' },
          {
            value: 'team',
            label: 'team.vue',
            icon: 'description',
            disabled: true,
          },
        ],
      },
      { value: 'app-vue', label: 'app.vue', icon: 'description' },
    ],
  },
  {
    value: 'server',
    label: 'server',
    icon: 'folder',
    children: [
      { value: 'api', label: 'api.ts', icon: 'description' },
      { value: 'auth', label: 'auth.ts', icon: 'description' },
    ],
  },
  { value: 'config', label: 'nuxt.config.ts', icon: 'settings' },
  { value: 'readme', label: 'README.md', icon: 'article' },
]
