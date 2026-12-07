<template>
  <DocsPage
    title="Introduction"
    description="A Vue 3 and Nuxt 4 UI framework: ready-made components on Tailwind CSS v4, with a Material and a Normal theme, light and dark."
  >
    <p>
      @badelellc/ui gives an app its buttons, fields, forms, overlays, navigation, tables, trees, boards and charts. You write templates with <code>MButton</code>, <code>MTextField</code> or <code>MAreaChart</code>, and style around them with Tailwind classes. Every component renders on the server, takes the keyboard, and works with screen readers.
    </p>

    <DocsSection title="What you get">
      <ul>
        <li><strong>Over 90 components</strong>, from buttons and fields to a sidebar, a command center, a table, a tree, a kanban board, a JSON editor and a chart family.</li>
        <li><strong>Two themes</strong>: Material, which follows Material Design 3, and Normal, flatter and bordered. One app can switch between them.</li>
        <li><strong>Light and dark</strong> in every colour, with no JavaScript to switch. A brand colour generates the whole palette at build time.</li>
        <li><strong>Every part can be styled</strong>: <code>class</code> for the root and <code>ui</code> for each element inside, including the components a component is made of.</li>
        <li><strong>Server rendering</strong> without a flash: the colour scheme is set before the page paints, and nothing reads the browser while rendering.</li>
        <li><strong>Accessible</strong>: focus, keyboard and ARIA come from Reka UI and are tested.</li>
      </ul>
    </DocsSection>

    <DocsSection title="Start">
      <ul>
        <li><NuxtLink to="/getting-started/installation">Install it in Nuxt</NuxtLink>, or <NuxtLink to="/getting-started/vite">in a Vite and Vue app</NuxtLink>.</li>
        <li>Build a first screen with the <NuxtLink to="/getting-started/quickstart">quickstart</NuxtLink>.</li>
        <li>Working with a coding agent? Read <NuxtLink to="/getting-started/ai">AI agents</NuxtLink>: every page is also Markdown.</li>
      </ul>
    </DocsSection>

    <DocsSection title="Built on">
      <p>
        Vue 3.5, Nuxt 4 or Vite, Tailwind CSS v4, Reka UI for focus and ARIA, VueUse, Regle for form validation, Material Symbols for icons, and CodeMirror and Shiki in their own entries. It is MIT licensed, and version 0.x: the API can still change between minor versions.
      </p>
    </DocsSection>
  </DocsPage>
</template>
