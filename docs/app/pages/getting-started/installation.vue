<template>
  <DocsPage
    title="Installation"
    description="Add @badelellc/ui to a Nuxt 4 app: one module, one stylesheet."
  >
    <p>
      You need Node 22.12 or later, Nuxt 4 and Tailwind CSS 4.3 or later. For a Vue app without Nuxt, see <NuxtLink to="/getting-started/vite">Vite</NuxtLink>.
    </p>

    <DocsSection title="1. Install">
      <DocsCode file="install/nuxt.sh" />
    </DocsSection>

    <DocsSection title="2. Add the module">
      <p>
        Settings go under <code>muz</code>. <code>color</code> is your brand colour; leave it out for the theme's own palette. Every option is in <NuxtLink to="/guides/configuration">Configuration</NuxtLink>.
      </p>
      <DocsCode file="install/nuxt.config.ts" title="nuxt.config.ts" />
    </DocsSection>

    <DocsSection title="3. Create the stylesheet">
      <p>
        The order matters: Tailwind first, then the library, then the theme.
      </p>
      <DocsCode file="install/main.css" title="app/assets/css/main.css" />
    </DocsSection>

    <DocsSection title="4. Use a component">
      <p>
        Components and composables are imported for you. <code>MSnackbarHost</code> belongs once in the root component.
      </p>
      <DocsCode file="install/app.vue" title="app/app.vue" />
    </DocsSection>

    <DocsSection title="What the module sets up">
      <ul>
        <li>Auto-imports for every component (<code>M</code> + name) and composable (<code>useColorScheme</code>, <code>useSnackbar</code>, <code>useMuzConfig</code>…).</li>
        <li>Tailwind's Vite plugin. Turn it off with <code>tailwind: false</code> if another module adds it.</li>
        <li>Self-hosted fonts: Google Sans Flex, JetBrains Mono and Material Symbols (<code>fonts: false</code> to skip).</li>
        <li>VueUse and Regle (<code>vueuse: false</code>, <code>regle: false</code>).</li>
        <li>A small script in the head that sets the colour scheme before the page paints.</li>
      </ul>
    </DocsSection>
  </DocsPage>
</template>
