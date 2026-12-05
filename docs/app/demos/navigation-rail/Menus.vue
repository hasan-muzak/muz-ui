<script setup lang="ts">
const page = ref<string>()
const items = [
  {
    label: 'Home',
    icon: 'home',
    value: 'home',
    active: true,
  },
  {
    label: 'Reports',
    icon: 'bar_chart',
    items: [
      { title: 'Revenue', icon: 'payments', value: 'revenue' },
      { title: 'Retention', icon: 'stacked_line_chart', value: 'retention' },
    ],
  },
  {
    label: 'Settings',
    icon: 'settings',
    items: [
      { title: 'Members', icon: 'group', value: 'members' },
      { title: 'Billing', icon: 'credit_card', value: 'billing' },
    ],
  },
]
</script>

<template>
  <div class="flex h-80 w-full overflow-hidden rounded-md border border-outline-variant">
    <MNavigationRail v-model:selected="page" :items="items" align="center" label="Main" />
    <div class="grow border-s border-outline-variant p-6 text-sm text-on-surface-variant">
      Chosen: <code>{{ page ?? 'nothing yet' }}</code>
    </div>
  </div>
</template>
