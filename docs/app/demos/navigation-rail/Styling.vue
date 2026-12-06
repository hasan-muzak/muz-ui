<script setup lang="ts">
const place = ref('home')
const items = [
  { label: 'Home', icon: 'home', value: 'home' },
  {
    label: 'Inbox',
    icon: 'inbox',
    value: 'inbox',
    badge: 3,
  },
  { label: 'Saved', icon: 'bookmark', value: 'saved' },
]
const account = { name: 'Ada Lovelace', description: 'ada@example.com' }
</script>

<template>
  <div class="flex h-[22rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MNavigationRail
      v-model="place"
      :items="items"
      :account="account"
      label="Main"
      :ui="{
        root: 'border-e border-outline-variant',
        indicator: '[--mz-icon-size:1.75rem] rounded-md',
        label: 'text-xs uppercase',
        badge: 'bg-tertiary text-on-tertiary',
        accountAvatar: 'ring-2 ring-primary',
      }"
    />
    <div class="grow p-6 text-sm text-on-surface-variant">
      Page: <code>{{ place }}</code>
    </div>
  </div>
</template>
