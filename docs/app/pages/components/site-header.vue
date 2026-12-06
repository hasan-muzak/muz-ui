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
      :initial="{ items, brand: 'Acme', logo: 'deployed_code', sticky: false }"
      :hide="['items', 'scrollTarget', 'drawerProps', 'value', 'menuOpen', 'announcementOpen']"
    />

    <p>
      Not <NuxtLink to="/components/app-bar">MAppBar</NuxtLink>, which is the top of an app's screen, nor <NuxtLink to="/components/page-header">MPageHeader</NuxtLink>, the title of a page in an app. This is the header of a landing page: <code>items</code> are links, small menus (<code>links</code>) and mega menus (<code>groups</code>, a <code>featured</code> card and a <code>footer</code> row). Rest the pointer on an item, press it, or reach it with Tab, open it with Enter and go into it with the down arrow. One box under the bar holds every menu and changes its size and place from one to the next.
    </p>
    <DocsDemo name="site-header/MegaMenu" />
    <p>
      The whole page at full width, in every look and layout: <NuxtLink to="/examples/site-header?look=lined">lined</NuxtLink>, <NuxtLink to="/examples/site-header?look=plain&layout=start">plain</NuxtLink>, <NuxtLink to="/examples/site-header?look=cards">cards</NuxtLink>, <NuxtLink to="/examples/site-header?look=contrast&layout=split">contrast</NuxtLink>, <NuxtLink to="/examples/site-header?look=soft&layout=pill">soft</NuxtLink>.
    </p>

    <DocsSection title="Links and small menus">
      <p>
        A site without mega menus: plain links, and an item with <code>links</code> for a short list under it. <code>active</code> marks the page the visitor is on, light as a selected row.
      </p>
      <DocsDemo name="site-header/Simple" />
    </DocsSection>

    <DocsSection title="Where a menu opens">
      <p>
        A menu opens in the middle of the bar, in the same place for every item, so going from one item to the next changes what it holds and not where it is. <code>menu-align="trigger"</code> opens it under its own item.
      </p>
      <DocsDemo name="site-header/Align" />
    </DocsSection>

    <DocsSection title="Looks">
      <p>
        Every block of a landing page has the same five looks, and the frame around them sets one for all; <code>look</code> on the header wins. <code>lined</code> sits on the frame's lines with marks where they cross, <code>plain</code> has no lines, <code>cards</code> floats as a card on a muted page, <code>contrast</code> is a dark band (<code>scheme</code> turns it light), and <code>soft</code> is tinted glass with round items. The menus follow: cells with lines, a plain list, a card, a dark panel, a tinted one.
      </p>
      <DocsDemo name="site-header/Looks" />
    </DocsSection>

    <DocsSection title="Layouts">
      <p>
        <code>layout</code> places the parts: <code>center</code> puts the items in the middle, <code>start</code> beside the brand, <code>split</code> on both sides of a brand in the middle, and <code>pill</code> makes the bar a pill as wide as what is in it. Every layout goes with every look.
      </p>
      <DocsDemo name="site-header/Layouts" />
    </DocsSection>

    <DocsSection title="Menus">
      <p>
        An item with <code>links</code> opens a small list under it. One with <code>groups</code> opens a mega menu, laid out by its <code>layout</code>: <code>columns</code>, a column per group with its heading; <code>featured</code>, the <code>featured</code> card beside the links; <code>grid</code>, every link as a tile with a larger icon. The <code>footer</code> row closes it. A slot named <code>panel-</code> and the item's <code>value</code> replaces a whole menu, and is enough on its own to make an item open one; it gets <code>close</code>. The <code>featured</code> slot replaces the card of every menu.
      </p>
      <DocsDemo name="site-header/Menus" />
    </DocsSection>

    <DocsSection title="On a scrolling page">
      <p>
        The header stays at the top (<code>sticky</code>) and follows what scrolls around it, the window or the nearest box that scrolls (<code>scroll-target</code> names another). With <code>transparent</code> it has no background at the top of the page and gets one, blurred with <code>blur</code>, once the page moves. <code>hide-on-scroll</code> slides it away while the page goes down and brings it back on the way up; never while a menu is open or something in it has focus. Nothing of this is known on the server, so the first render is the top of the page.
      </p>
      <DocsDemo name="site-header/Sticky" />
    </DocsSection>

    <DocsSection title="Announcement">
      <p>
        <code>announcement</code> is a line above the header: a text, or an object with a <code>badge</code>, an <code>icon</code>, and a link (<code>to</code> or <code>href</code>, with <code>link-label</code> as its words). It scrolls away with the page while the bar stays. Its close button sets <code>v-model:announcement-open</code>; <code>@announcement-close</code> can keep it with <code>preventDefault()</code>. To keep it closed between visits, store the model, read after mounting so the server and the first render agree. The <code>announcement</code> slot replaces what it says.
      </p>
      <DocsDemo name="site-header/Announcement" />
    </DocsSection>

    <DocsSection title="On a phone">
      <p>
        Below <code>collapse</code> (<code>lg</code>, 1024px, by default) the items go into a drawer behind a menu button: links as rows, menus as sections that fold out, and the <code>actions</code> slot again at the bottom at full width (<code>drawer-actions</code> replaces it). <code>narrow-actions</code> stays in the bar beside the button. The width is the header's own (a container query), so the server sends what fits. The drawer locks the page's scroll, and closes when a link is followed or the header grows past <code>collapse</code>. <code>drawer-props</code> goes to the <NuxtLink to="/components/drawer">MDrawer</NuxtLink>.
      </p>
      <DocsDemo name="site-header/Mobile" />
    </DocsSection>

    <DocsSection title="On a landing page">
      <p>
        The header's width is <code>--mz-page-width</code> (75rem) with <code>--mz-page-gutter</code> (1.5rem) inside, and its lines are <code>--mz-frame-line</code>, so it lines up with the landing frame and its sections. Alone, the same values are its defaults.
      </p>
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Reka's navigation menu: the header is a <code>nav</code> named by <code>label</code>, items with a menu are buttons with <code>aria-expanded</code> and <code>aria-controls</code>, and the menu follows its button in the order of Tab. Enter or Space opens a menu and the down arrow goes into it, the side arrows move between items, Escape closes it and gives focus back to its item. A pointer opens a menu after <code>open-delay</code>; moving to the next item within <code>skip-delay</code> opens that one at once. The current page is <code>aria-current="page"</code>: the router marks a <code>to</code> link itself, <code>active</code> marks the others.
      </p>
    </DocsSection>

    <DocsApi component="MSiteHeader" />
  </DocsPage>
</template>
