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
      As in Material 3: 80dp wide, the current place in a pill behind a filled icon, and its name below. Three to seven places read well; more go in an <code>MSidebar</code>. Places with <code>end</code> are at the bottom, such as settings, and <code>account</code> below them: an avatar that opens a menu headed by the name. The header holds a menu button or a FAB, the footer slot anything else at hand.
    </p>
    <DocsDemo name="navigation-rail/Basic" />

    <DocsSection title="With a menu">
      <p>
        A place with <code>items</code> opens them in a menu beside it, in place of being chosen. <code>v-model:selected</code> is the row chosen there. <code>align="center"</code> puts the places in the middle.
      </p>
      <DocsDemo name="navigation-rail/Menus" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>item</code>, <code>indicator</code>, <code>label</code>, and the parts of what is inside it under their names, such as <code>badgeLabel</code>, <code>menuItemTitle</code> or <code>accountAvatar</code>. Larger icons are <code>[--mz-icon-size:…]</code> on <code>indicator</code>, whose pill grows with them.
      </p>
      <DocsDemo name="navigation-rail/Styling" />
    </DocsSection>

    <DocsApi component="MNavigationRail" />
  </DocsPage>
</template>
