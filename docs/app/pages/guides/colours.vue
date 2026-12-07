<template>
  <DocsPage
    title="Colours and themes"
    description="One brand colour makes the whole palette, light and dark. Two themes give it a shape."
  >
    <DocsSection title="Brand colour">
      <p>
        Give one hex colour. Primary, secondary and tertiary, the surfaces, and error, warning, success and info are generated from it for light and for dark at build time, and shipped as plain CSS.
      </p>
      <DocsCode file="colours/nuxt.config.ts" title="nuxt.config.ts" />
    </DocsSection>

    <DocsSection title="Colour roles">
      <p>
        Write roles, not colours: they change with the scheme, the theme and the brand. In Tailwind they are colours like any other.
      </p>
      <ul>
        <li>Surfaces: <code>bg-background</code> (the page), <code>bg-surface</code> (cards), <code>bg-surface-container</code> and its <code>-low</code>, <code>-high</code>, <code>-highest</code> steps, <code>bg-surface-bright</code> (what floats).</li>
        <li>Text: <code>text-on-surface</code>, <code>text-on-surface-variant</code> for quieter text, <code>text-muted</code>.</li>
        <li>Lines: <code>border-outline-variant</code>, and <code>border-outline</code> for stronger ones.</li>
        <li>Accents: <code>primary</code>, <code>secondary</code>, <code>tertiary</code>, <code>success</code>, <code>warning</code>, <code>error</code>, <code>info</code>, each with <code>on-x</code>, <code>x-container</code> and <code>on-x-container</code>.</li>
        <li>Charts: <code>chart-1</code> to <code>chart-8</code>.</li>
      </ul>
      <DocsCode file="colours/roles.vue" />
      <p>
        Components take a <code>color</code> prop with the accent names. The <NuxtLink to="/showcase">Foundations</NuxtLink> page shows every role.
      </p>
    </DocsSection>

    <DocsSection title="Themes">
      <p>
        <strong>Material</strong> follows Material Design 3. <strong>Normal</strong> is flatter and bordered, and still provisional. Both have the same components, props and parts; only the look differs.
      </p>
      <p>
        To switch at runtime, list both, import both stylesheets, and change the theme:
      </p>
      <DocsCode file="colours/themes.ts" title="nuxt.config.ts" />
      <DocsCode file="colours/themes.css" title="app/assets/css/main.css" />
      <DocsCode file="colours/switch.ts" />
      <p>
        <code>&lt;MProvider theme="normal"&gt;</code> does the same for part of a page.
      </p>
    </DocsSection>
  </DocsPage>
</template>
