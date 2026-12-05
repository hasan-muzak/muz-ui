<script setup lang="ts">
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
</script>

<template>
  <DocsPage
    title="Navigation rail"
    description="The few main places of an app, as icons with a name, down the side."
    component="MNavigationRail"
  >
    <DocsPlayground
      component="MNavigationRail"
      :initial="{ items, modelValue: 'home', label: 'Main', class: 'h-80' }"
      :hide="['items', 'modelValue', 'selected']"
    />

    <p>
      As in Material 3: 80dp wide, the current place in a pill behind a filled icon, and its name below. Three to seven places read well; more go in an <code>MSidebar</code>. The header holds a menu button or a FAB, the footer what is always at hand.
    </p>
    <DocsDemo name="navigation-rail/Basic" />

    <DocsSection title="With a menu">
      <p>
        A place with <code>items</code> opens them in a menu beside it, in place of being chosen. <code>v-model:selected</code> is the row chosen there. <code>align="center"</code> puts the places in the middle.
      </p>
      <DocsDemo name="navigation-rail/Menus" />
    </DocsSection>

    <DocsApi component="MNavigationRail" />
  </DocsPage>
</template>
