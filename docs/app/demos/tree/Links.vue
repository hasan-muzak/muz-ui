<script setup lang="ts">
import type { TreeEntry } from './files'

const items: TreeEntry[] = [
  {
    value: 'guide',
    label: 'Guide',
    icon: 'menu_book',
    children: [
      { value: 'install', label: 'Installation', href: '#installation' },
      {
        value: 'theming',
        label: 'Theming',
        href: '#theming',
        active: true,
      },
      { value: 'dark', label: 'Dark mode', href: '#dark-mode' },
    ],
  },
  {
    value: 'api',
    label: 'API',
    icon: 'code',
    children: [
      { value: 'components', label: 'Components', href: '#components' },
      { value: 'composables', label: 'Composables', href: '#composables' },
    ],
  },
]
</script>

<template>
  <MTree :items="items" aria-label="Documentation" class="max-w-xs" size="sm" />
</template>
