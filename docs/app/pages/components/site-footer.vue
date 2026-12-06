<script setup lang="ts">
import { acmeLogo, columns, legal, social } from '~/demos/site-footer/site'
</script>

<template>
  <DocsPage
    title="Site footer"
    description="The bottom of a website: brand, newsletter, columns of links, profiles, how the systems are, the legal row, and the brand in giant letters."
    component="MSiteFooter"
  >
    <DocsPlayground
      component="MSiteFooter"
      :initial="{ brand: 'Acme', logo: acmeLogo, description: 'The platform for teams that ship.', columns, social, legal, status: {}, copyright: '© 2026 Acme, Inc.', class: 'w-full' }"
      :hide="['columns', 'social', 'legal', 'status', 'messages', 'onSubscribe', 'logo']"
    />

    <p>
      Everything is a prop, and a slot where an app wants its own: <code>brand</code> and <code>logo</code> (an SVG as markup, or one we ship by name), <code>description</code>, <code>columns</code> of links, <code>social</code> profiles, <code>status</code>, <code>copyright</code> and <code>legal</code>. <code>newsletter</code> adds a field that calls <code>onSubscribe</code> with the email, busy until its promise is done. <code>scheme-switch</code> adds light, system and dark buttons for the page's scheme. <code>wordmark</code> writes the brand in giant letters at the very bottom, cut off by the edge, or other words when it is a string.
    </p>
    <DocsDemo name="site-footer/Columns" />

    <DocsSection title="Looks">
      <p>
        The same five looks as every landing block. <code>contrast</code> is the dark footer many sites end with, also on a light page.
      </p>
      <DocsDemo name="site-footer/Looks" />
    </DocsSection>

    <DocsSection title="One row">
      <p>
        <code>layout="simple"</code> puts the brand and the links in one quiet row, without the titles of their columns. The <code>settings</code> slot is at the end of the last row, for a language menu.
      </p>
      <DocsDemo name="site-footer/Simple" />
    </DocsSection>

    <DocsSection title="Centred">
      <p>
        <code>layout="centered"</code> stacks everything in the middle.
      </p>
      <DocsDemo name="site-footer/Centered" />
    </DocsSection>

    <DocsSection title="Profiles and status">
      <p>
        A profile is <code>{ platform, href }</code>: <code>github</code>, <code>x</code>, <code>linkedin</code>, <code>discord</code>, <code>youtube</code>, <code>bluesky</code> and the providers of the auth page have their logo and name, from Gil Barbara's SVG Logos (CC0). Others take a <code>logo</code> or an <code>icon</code> and a <code>label</code>. Logos are grey until the pointer is on them. <code>status</code> is a pill with a dot: <code>operational</code>, <code>degraded</code>, <code>outage</code> or <code>maintenance</code>, each with its words in <code>messages</code>, and a link to the status page with <code>href</code>.
      </p>
    </DocsSection>

    <DocsApi component="MSiteFooter" />
  </DocsPage>
</template>
