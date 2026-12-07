<template>
  <DocsPage
    title="Vite and Vue"
    description="Add @badelellc/ui to a Vue 3 app built with Vite, without Nuxt."
  >
    <p>
      The Vite plugin does at build time what the Nuxt module does: Tailwind, fonts and auto-imports. <code>createMuz()</code> does the rest in the app. Both read the same settings, so keep them in one file.
    </p>

    <DocsSection title="1. Install">
      <DocsCode file="install/nuxt.sh" />
    </DocsSection>

    <DocsSection title="2. Write the settings once">
      <DocsCode file="install/muz.config.ts" title="muz.config.ts" />
    </DocsSection>

    <DocsSection title="3. Add the plugin">
      <p>
        Build options such as <code>color</code> go here; see <NuxtLink to="/guides/configuration">Configuration</NuxtLink>.
      </p>
      <DocsCode file="install/vite.config.ts" title="vite.config.ts" />
    </DocsSection>

    <DocsSection title="4. Install the app plugin">
      <DocsCode file="install/main.ts" title="src/main.ts" />
    </DocsSection>

    <DocsSection title="5. Create the stylesheet">
      <DocsCode file="install/main.css" title="src/main.css" />
    </DocsSection>

    <DocsSection title="Your own component resolver">
      <p>
        If you register <code>unplugin-vue-components</code> yourself, turn the plugin's off with <code>components: false</code> and use the resolver.
      </p>
      <DocsCode file="install/resolver.ts" title="vite.config.ts" />
    </DocsSection>
  </DocsPage>
</template>
