<script setup lang="ts">
const items = [
  {
    value: 'overview',
    label: 'Overview',
    icon: 'dashboard',
    content: 'How the project is doing.',
  },
  {
    value: 'issues',
    label: 'Issues',
    icon: 'bug_report',
    badge: 4,
    content: 'Four open issues.',
  },
  {
    value: 'settings',
    label: 'Settings',
    icon: 'settings',
    content: 'Name, members and billing.',
    // One tab's own parts come after those of the tabs.
    ui: { label: 'text-on-surface-variant' },
  },
]
</script>

<template>
  <MTabs
    :items="items"
    class="w-full"
    :ui="{
      label: 'font-semibold',
      iconSymbol: 'text-primary',
      badgeLabel: 'font-bold',
      panel: 'p-4 text-on-surface-variant',
    }"
  />
</template>
