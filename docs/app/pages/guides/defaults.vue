<template>
  <DocsPage
    title="Default props"
    description="Change what a component looks like everywhere, or in one part of the page, without repeating props."
  >
    <DocsSection title="For the whole app">
      <p>
        <code>defaults</code> sets props per component. A prop written on a component still wins.
      </p>
      <DocsCode file="defaults/nuxt.config.ts" title="nuxt.config.ts" />
    </DocsSection>

    <DocsSection title="For part of a page">
      <p>
        <NuxtLink to="/components/provider">MProvider</NuxtLink> takes the same <code>defaults</code>, and also <code>theme</code>, <code>scheme</code>, <code>shape</code>, <code>ripple</code>, <code>tokens</code> and <code>disableAnimation</code>, for everything inside it. It adds no box to the layout.
      </p>
      <DocsCode file="defaults/provider.vue" />
      <DocsDemo name="provider/Defaults" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        <code>disableAnimation</code> exists on every component, on the provider and in the config. The visitor's reduced-motion setting turns transitions off without any of them.
      </p>
    </DocsSection>
  </DocsPage>
</template>
