<script setup lang="ts">
const place = ref('home')
const items = [
  { label: 'Home', icon: 'home', value: 'home' },
  { label: 'Search', icon: 'search', value: 'search' },
  {
    label: 'Inbox',
    icon: 'inbox',
    value: 'inbox',
    badge: 3,
  },
  {
    label: 'Saved',
    icon: 'bookmark',
    value: 'saved',
    badge: true,
  },
  {
    label: 'Archive',
    icon: 'archive',
    value: 'archive',
    disabled: true,
  },
  {
    label: 'Settings',
    icon: 'settings',
    value: 'settings',
    end: true,
  },
]
const account = {
  name: 'Ada Lovelace',
  description: 'ada@example.com',
  items: [
    { title: 'Profile', icon: 'person' },
    { title: 'Sign out', icon: 'logout' },
  ],
}
</script>

<template>
  <div class="flex h-[30rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MNavigationRail v-model="place" :items="items" :account="account" label="Main">
      <template #header>
        <MButton variant="text" icon="menu" aria-label="Menu" />
        <MButton variant="tonal" color="tertiary" icon="edit" aria-label="Write" size="lg" />
      </template>
    </MNavigationRail>
    <div class="grow border-s border-outline-variant p-6 text-sm text-on-surface-variant">
      Page: <code>{{ place }}</code>
    </div>
  </div>
</template>
