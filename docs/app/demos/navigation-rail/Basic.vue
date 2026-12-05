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
]
</script>

<template>
  <div class="flex h-[30rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MNavigationRail v-model="place" :items="items" label="Main">
      <template #header>
        <MButton variant="text" icon="menu" aria-label="Menu" />
        <MButton variant="tonal" color="tertiary" icon="edit" aria-label="Write" size="lg" />
      </template>
      <template #footer>
        <MButton variant="text" icon="settings" aria-label="Settings" />
      </template>
    </MNavigationRail>
    <div class="grow border-s border-outline-variant p-6 text-sm text-on-surface-variant">
      Page: <code>{{ place }}</code>
    </div>
  </div>
</template>
