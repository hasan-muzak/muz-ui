# @badelellc/ui

A Vue 3 and Nuxt 4 UI framework: Material and Normal themes, light and dark
schemes, Tailwind CSS v4, VueUse, Reka UI and Material Symbols.

Over 80 components: buttons, fields and forms, overlays, navigation and app
layout, tables, trees, kanban, and a chart family (line, area, bar, donut,
radar, heatmap, scatter, funnel, geo). Every element of every component can be
styled through its `ui` prop.

> 0.x: the API can still change between minor versions. The Normal theme is provisional.

- [Requirements](#requirements)
- [Getting started with Nuxt](#getting-started-with-nuxt)
- [Getting started with Vite and Vue](#getting-started-with-vite-and-vue)
- [Configuration](#configuration)
- [Brand colour](#brand-colour)
- [Light and dark](#light-and-dark)
- [Themes](#themes)
- [Icons](#icons)
- [Styling components](#styling-components)
- [Default props](#default-props)
- [Snackbars](#snackbars)
- [Forms](#forms)
- [Code blocks, JSON editor and maps](#code-blocks-json-editor-and-maps)
- [Server rendering](#server-rendering)

## Requirements

- Node 22.12 or later
- Vue 3.5 or later
- Tailwind CSS 4.3 or later
- Nuxt 4, or Vite 7 or 8

## Getting started with Nuxt

**1. Install**

```sh
pnpm add @badelellc/ui tailwindcss
```

**2. Add the module** in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['@badelellc/ui/nuxt'],
  css: ['~/assets/css/main.css'],
  muz: {
    theme: 'material',
    color: '#0b57d0',
  },
})
```

**3. Create the stylesheet** `app/assets/css/main.css`:

```css
@import "tailwindcss";
@import "@badelellc/ui";
@import "@badelellc/ui/material";
```

The order matters: Tailwind first, then the library, then the theme.

**4. Use a component.** Components and composables are imported for you:

```vue
<script setup lang="ts">
const name = ref('')
const snackbar = useSnackbar()
</script>

<template>
  <MTextField v-model="name" label="Project name" />
  <MButton icon="add" variant="tonal" @click="snackbar.show(`Created ${name}`)">
    Create
  </MButton>
  <MSnackbarHost />
</template>
```

The module also sets up:

- Tailwind's Vite plugin
- the fonts, self-hosted: Google Sans Flex, JetBrains Mono and Material Symbols
- VueUse
- Regle, for form validation

Each of these can be turned off; see [Configuration](#configuration).

## Getting started with Vite and Vue

**1. Install**

```sh
pnpm add @badelellc/ui tailwindcss
```

**2. Write the settings once** in `muz.config.ts`. The build and the app both read it:

```ts
import { defineMuzConfig } from '@badelellc/ui'

export default defineMuzConfig({
  theme: 'material',
  scheme: 'auto',
})
```

**3. Add the plugin** in `vite.config.ts`:

```ts
import muz from '@badelellc/ui/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import config from './muz.config'

export default defineConfig({
  plugins: [
    vue(),
    muz({ ...config, color: '#0b57d0' }),
  ],
})
```

The plugin does the same work as the Nuxt module:

- registers Tailwind
- self-hosts the fonts
- auto-imports components in templates
- auto-imports Vue, VueUse, Regle and the library's composables

**4. Install the app plugin** in `src/main.ts`:

```ts
import { createMuz } from '@badelellc/ui'
import { createApp } from 'vue'
import config from '../muz.config'
import App from './App.vue'
import './main.css'

createApp(App).use(createMuz(config)).mount('#app')
```

**5. Create the stylesheet** `src/main.css` with the same three imports as in Nuxt:

```css
@import "tailwindcss";
@import "@badelellc/ui";
@import "@badelellc/ui/material";
```

If you register `unplugin-vue-components` yourself, set `components: false` and
use the resolver:

```ts
import { MuzResolver } from '@badelellc/ui/vite'

Components({ resolvers: [MuzResolver()] })
```

## Configuration

In Nuxt everything goes under `muz` in `nuxt.config.ts`. In Vite, build options go to `muz()`
and runtime options to `createMuz()`. Share them through `muz.config.ts`.

### Build options

These need a rebuild to change.

| Option | Default | What it does |
|---|---|---|
| `theme` | `'material'` | The visual language: `'material'` or `'normal'`. |
| `themes` | `[theme]` | Every theme the app can switch to at runtime. Import each one's CSS. |
| `color` | none | Brand colour: a hex seed, such as `'#0b57d0'`. The light and dark palettes are generated from it at build time. Leave it out for the theme's own palette. |
| `prefix` | `'M'` | Component name prefix: `MButton`, or `UiButton` with `'Ui'`. |
| `fonts` | `true` | Self-host Google Sans Flex, JetBrains Mono and Material Symbols. |
| `icons.style` | `'outlined'` | Material Symbols family: `'outlined'`, `'rounded'` or `'sharp'`. |
| `icons.styles` | none | More families to load, for components that use another one. |
| `icons.names` | all | Ship only these icons. The full font is 3 to 5 MB. |
| `tailwind` | `true` | Register Tailwind's Vite plugin. Turn it off if something else already does. |
| `vueuse` | `true` | Nuxt only: install `@vueuse/nuxt`. |
| `regle` | `true` | Nuxt only: install `@regle/nuxt`. |
| `components` | `true` | Vite only: auto-import components. |
| `autoImport` | `true` | Vite only: auto-import composables. |

### Runtime options

These can change while the app runs.

| Option | Default | What it does |
|---|---|---|
| `scheme` | `'auto'` | Colour scheme until the visitor picks one: `'light'`, `'dark'` or `'auto'`, which follows the system. |
| `shape` | `'rounded'` | `'sharp'` makes every corner square. |
| `ripple` | `'wave'` (Material), `'none'` (Normal) | Press feedback: `'wave'`, `'sweep'` or `'none'`. |
| `disableAnimation` | `false` | Turn off every animation. The system's reduce-motion setting is respected either way. |
| `locale` | `'en'` | How numbers are written, such as `'tr'` or `'en-GB'`. It is never read from the browser, because the server cannot know it. |
| `icons` | | `weight` (100–700), `grade` (-50–200) and `fill` for Material Symbols. |
| `defaults` | | Default props per component. See [Default props](#default-props). |
| `tokens` | | Design tokens by name, without the `--mz-` prefix. |
| `storageKey` | `'mz-color-scheme'` | localStorage key for the visitor's scheme. |

In Nuxt, `app.config.ts` can override the runtime options:

```ts
export default defineAppConfig({
  muz: { shape: 'sharp' },
})
```

## Brand colour

```ts
muz: { color: '#7c3aed' }
```

The colour generates a full palette with primary, secondary, tertiary and the
error, warning and success roles, for light and for dark. It is shipped as plain
CSS, so no JavaScript runs for colours.

Components take a `color` prop for these roles:

```vue
<MButton color="tertiary">
  Share
</MButton>
```

## Light and dark

Every colour is a CSS `light-dark()` pair, so switching costs nothing.
`useColorScheme()` reads and changes the scheme, and remembers the visitor's
choice:

```vue
<script setup lang="ts">
const { isDark, toggle } = useColorScheme()
</script>

<template>
  <MButton :icon="isDark ? 'light_mode' : 'dark_mode'" :aria-label="isDark ? 'Light' : 'Dark'" @click="toggle()" />
</template>
```

For part of a page, such as a dark sidebar in a light app, use a provider:

```vue
<MProvider scheme="dark">
  <MSidebar :sections="sections" />
</MProvider>
```

## Themes

Two themes ship:

- **Material** follows Material Design 3.
- **Normal** is flatter and bordered.

To switch between them at runtime:

1. List both in `themes`.
2. Import both stylesheets.
3. Change the theme through `useMuzConfig()`.

```ts
muz: { theme: 'material', themes: ['normal'] }
```

```css
@import "tailwindcss";
@import "@badelellc/ui";
@import "@badelellc/ui/material";
@import "@badelellc/ui/normal";
```

```ts
useMuzConfig()!.theme = 'normal'
```

`<MProvider theme="normal">` does the same for part of the page.

## Icons

Icons are [Material Symbols](https://fonts.google.com/icons), by name:

```vue
<MIcon name="settings" />
<MButton icon="download">Export</MButton>
```

In production, ship only the icons you use. The library's own icons are kept
automatically:

```ts
muz: {
  icons: {
    style: 'rounded',
    names: ['home', 'settings', 'download', 'add'],
  },
}
```

## Styling components

Every component takes `class` for its root and `ui` for its parts. Your classes
are merged over the theme's, so a conflicting class wins:

```vue
<MCard class="max-w-sm" :ui="{ title: 'text-lg font-bold', header: 'pb-0' }" />
```

Parts of the components inside a component come under a prefix. The sidebar
draws a rail, the rail draws items, and an item has an icon and a label:

```vue
<MSidebar
  :sections="sections"
  :ui="{
    rail: 'border-e border-outline-variant',
    railItem: 'gap-1',
    railLabel: 'font-semibold',
    listItemTitle: 'text-sm',
  }"
/>
```

Your editor completes the keys. Each component's docs page lists its parts.

In collections, an item's own `ui` is applied after the parent's:

```vue
<MList :ui="{ itemTitle: 'font-medium' }">
  <MListItem title="Inbox" />
  <MListItem title="Spam" :ui="{ title: 'text-error' }" />
</MList>
```

Use the theme's colour utilities so dark mode keeps working: `bg-surface-container`,
`text-on-surface-variant`, `border-outline-variant`, `text-primary` and so on.

## Default props

To change a component's default props for the whole app:

```ts
muz: {
  defaults: {
    MButton: { variant: 'tonal', radius: 'md' },
    MDialog: { elevation: 0, bordered: true },
  },
}
```

For one part of the page:

```vue
<MProvider :defaults="{ MTextField: { size: 'sm' } }">
  …
</MProvider>
```

A prop you pass explicitly always wins.

## Snackbars

Put one host in the root component. Then show messages from anywhere:

```vue
<!-- app.vue -->
<template>
  <NuxtPage />
  <MSnackbarHost />
</template>
```

```ts
const snackbar = useSnackbar()

snackbar.show('Saved')
snackbar.error('Could not save', { action: { label: 'Retry', onClick: save } })
```

## Forms

Validation uses [Regle](https://reg.le.dev). `useRegle` is auto-imported. The
rules come from `@regle/rules`; install it to import them:

```sh
pnpm add @regle/rules
```

`MForm` takes the validation. `MFormField` shows one field's error, once the
field has been left:

```vue
<script setup lang="ts">
import { email, required } from '@regle/rules'

const form = ref({ email: '' })
const { r$ } = useRegle(form, { email: { required, email } }, { autoDirty: false })

async function send(data: typeof form.value) {
  // `submit` runs only when everything is valid.
}
</script>

<template>
  <MForm :regle="r$" @submit="send">
    <MFormField :field="r$.email">
      <MTextField v-model.trim="form.email" type="email" label="Email" />
    </MFormField>
    <MButton type="submit">
      Send
    </MButton>
  </MForm>
</template>
```

## Code blocks, JSON editor and maps

Three larger components live in their own entries, so apps that don't use them
don't pay for them:

```ts
import { MCodeBlock } from '@badelellc/ui/code' // Shiki highlighting
import { MJsonEditor } from '@badelellc/ui/editor' // CodeMirror 6
import { world } from '@badelellc/ui/geo' // countries for MGeoChart
```

In Nuxt and with the Vite plugin they are auto-imported like the rest.

`MJsonEditor` is a real code editor for JSON: Tab indents, Enter splits brackets,
brackets and quotes close themselves, objects fold, errors are marked where they
are, and Format (Shift+Alt+F) lays the text out. `v-model` is the text; `@change`
gives the parsed value:

```vue
<script setup lang="ts">
const json = ref('{ "retries": 3 }')
const config = ref<unknown>()
</script>

<template>
  <MJsonEditor v-model="json" label="Config" :max-height="400" @change="config = $event" />
</template>
```

Keyboard users leave the editor with Escape, then Tab.

## Server rendering

Everything renders on the server, and the first client render matches it. The
colour scheme is set before the page paints, so there is no flash. Nothing
reads `window` or storage while rendering.

## License

MIT
