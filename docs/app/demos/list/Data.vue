<script setup lang="ts">
import type { ListEntry } from '@badelellc/ui'

const items: ListEntry[] = [
  { title: 'Overview', icon: 'dashboard', active: true },
  { title: 'Customers', icon: 'group', trailing: '1,204' },
  { type: 'divider' },
  {
    type: 'group',
    label: 'Workspace',
    items: [
      { title: 'Members', icon: 'badge' },
      {
        title: 'Settings',
        icon: 'settings',
        items: [
          { title: 'General' },
          { title: 'Billing' },
        ],
      },
    ],
  },
]
</script>

<template>
  <MList :items="items" class="w-64" />
</template>
