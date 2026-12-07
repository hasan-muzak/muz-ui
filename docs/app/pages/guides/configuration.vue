<template>
  <DocsPage
    title="Configuration"
    description="Every setting: what is fixed at build time, what can change while the app runs, and where each goes."
  >
    <p>
      In Nuxt everything goes under <code>muz</code> in <code>nuxt.config.ts</code>. In a Vite app, build options go to the <code>muz()</code> plugin and runtime options to <code>createMuz()</code>; share them through <code>muz.config.ts</code> (see <NuxtLink to="/getting-started/vite">Vite</NuxtLink>).
    </p>
    <DocsCode file="config/nuxt.config.ts" title="nuxt.config.ts" />

    <DocsSection title="Build options">
      <p>
        These are compiled into CSS and imports, so changing one needs a rebuild.
      </p>
      <ul>
        <li><code>theme</code>: <code>'material'</code> (default) or <code>'normal'</code>.</li>
        <li><code>themes</code>: every theme the app can switch to at runtime. Import each one's stylesheet. Default: only <code>theme</code>.</li>
        <li><code>color</code>: brand colour as a hex seed, such as <code>'#0b57d0'</code>. Light and dark palettes are generated from it. Leave it out for the theme's own palette. See <NuxtLink to="/guides/colours">Colours and themes</NuxtLink>.</li>
        <li><code>prefix</code>: component name prefix. <code>'M'</code> gives <code>MButton</code>; <code>'Ui'</code> gives <code>UiButton</code>.</li>
        <li><code>fonts</code>: self-host Google Sans Flex, JetBrains Mono and Material Symbols. Default <code>true</code>.</li>
        <li><code>icons.style</code>, <code>icons.styles</code>, <code>icons.names</code>: which Material Symbols families to load, and which icons to keep. See <NuxtLink to="/guides/icons">Icons</NuxtLink>.</li>
        <li><code>tailwind</code>: register Tailwind's Vite plugin. Default <code>true</code>.</li>
        <li>Nuxt only: <code>vueuse</code> and <code>regle</code> install those modules. Default <code>true</code>.</li>
        <li>Vite only: <code>components</code> and <code>autoImport</code> auto-import components and composables. Default <code>true</code>.</li>
      </ul>
    </DocsSection>

    <DocsSection title="Runtime options">
      <p>
        These can change while the app runs, through <code>useMuzConfig()</code>, and for part of a page through <NuxtLink to="/components/provider">MProvider</NuxtLink>.
      </p>
      <ul>
        <li><code>scheme</code>: <code>'auto'</code> (default) follows the system; <code>'light'</code> or <code>'dark'</code> until the visitor picks. See <NuxtLink to="/guides/dark-mode">Light and dark</NuxtLink>.</li>
        <li><code>shape</code>: <code>'rounded'</code> (default) or <code>'sharp'</code>, every corner square.</li>
        <li><code>ripple</code>: <code>'wave'</code>, <code>'sweep'</code> or <code>'none'</code>. Material defaults to wave, Normal to none.</li>
        <li><code>disableAnimation</code>: turns off every animation. The system's reduce-motion setting is respected either way.</li>
        <li><code>locale</code>: how numbers are written, such as <code>'tr'</code> or <code>'en-GB'</code>. Default <code>'en'</code>. Never read from the browser, because the server cannot know it.</li>
        <li><code>icons</code>: <code>weight</code> (100–700), <code>grade</code> (-50–200) and <code>fill</code> for the icon font.</li>
        <li><code>defaults</code>: default props per component. See <NuxtLink to="/guides/defaults">Default props</NuxtLink>.</li>
        <li><code>tokens</code>: design tokens by name, without the <code>--mz-</code> prefix.</li>
        <li><code>storageKey</code>: the localStorage key of the visitor's scheme. Default <code>'mz-color-scheme'</code>.</li>
      </ul>
    </DocsSection>

    <DocsSection title="Override in app.config">
      <p>
        In Nuxt, <code>app.config.ts</code> overrides the runtime options without touching <code>nuxt.config.ts</code>, for example per layer.
      </p>
      <DocsCode file="config/app.config.ts" title="app.config.ts" />
    </DocsSection>

    <DocsSection title="Separate entries">
      <p>
        Three larger pieces live in their own entries, so apps that do not use them do not load them.
      </p>
      <DocsCode file="entries/imports.ts" />
    </DocsSection>
  </DocsPage>
</template>
