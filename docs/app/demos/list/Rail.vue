<script setup>
import { ref } from 'vue'

const rail = ref(false)
const page = ref('overview')
const items = [
  { value: 'overview', title: 'Overview', icon: 'dashboard' },
  {
    value: 'customers',
    title: 'Customers',
    icon: 'group',
    trailing: '1,204',
  },
  {
    title: 'Products',
    icon: 'inventory_2',
    items: [
      { value: 'catalogue', title: 'Catalogue' },
      { value: 'prices', title: 'Prices' },
    ],
  },
  {
    type: 'group',
    label: 'Workspace',
    items: [
      { value: 'members', title: 'Members', icon: 'badge' },
      { value: 'settings', title: 'Settings', icon: 'settings' },
    ],
  },
]
</script>

<template>
  <div class="flex h-80 w-full max-w-lg overflow-hidden rounded-md border border-outline-variant">
    <nav aria-label="Example" class="shrink-0 border-e border-outline-variant transition-[width] motion-200 ease-standard" :class="rail ? 'w-[calc(3.375rem+1px)]' : 'w-56'">
      <MList v-model="page" :items="items" :rail="rail" />
    </nav>
    <div class="p-3">
      <MButton variant="text" size="sm" :icon="rail ? 'left_panel_open' : 'left_panel_close'" @click="rail = !rail">
        {{ rail ? 'Expand' : 'Collapse' }}
      </MButton>
    </div>
  </div>
</template>
