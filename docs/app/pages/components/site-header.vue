<script setup lang="ts">
import { items } from '../../demos/site-header/items'
</script>

<template>
  <DocsPage
    title="Site header"
    description="The top of a marketing site: the brand, links and mega menus, actions, an announcement above it and a drawer on a phone."
    component="MSiteHeader"
  >
    <DocsPlayground
      component="MSiteHeader"
      :initial="{ items, brand: 'Acme', logo: 'deployed_code', collapse: 'md', sticky: false, class: 'mb-[26rem]' }"
      :hide="['items', 'scrollTarget', 'drawerProps', 'value', 'menuOpen', 'announcementOpen']"
    />

    <p>
      Not <NuxtLink to="/components/app-bar">MAppBar</NuxtLink>, which is the top of an app's screen, nor <NuxtLink to="/components/page-header">MPageHeader</NuxtLink>, the title of a page in an app. This is the header of a landing page: <code>items</code> are links, small menus (<code>links</code>) and mega menus (<code>groups</code>, a <code>featured</code> card and a <code>footer</code> row). Rest the pointer on an item, press it, or reach it with Tab and open it with Enter or the down arrow. One box under the bar holds every menu and changes its size and place from one to the next.
    </p>
    <DocsDemo name="site-header/MegaMenu" />

    <DocsSection title="Looks">
      <p>
        Every block of a landing page has the same five looks, and the frame around them sets one for all; <code>look</code> on the header wins. <code>lined</code> sits on the frame's lines with marks where they cross, <code>plain</code> has no lines, <code>cards</code> floats as a card on a muted page, <code>contrast</code> is a dark band (<code>scheme</code> turns it light), and <code>soft</code> is tinted glass with round items. The menus follow: cells with lines, a plain list, a card, a dark panel, a tinted one.
      </p>
      <DocsDemo name="site-header/Looks" />
    </DocsSection>
  </DocsPage>
</template>
