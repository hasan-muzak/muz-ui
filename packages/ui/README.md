# @badelellc/ui

A Vue 3 and Nuxt 4 UI framework: Material and Normal themes, light and dark
schemes, Tailwind CSS v4, VueUse, Reka UI and Material Symbols.

Over 80 components: buttons, fields and forms, overlays, navigation and app
layout, tables, trees, kanban, and a chart family (line, area, bar, donut,
radar, heatmap, scatter, funnel, geo). Every element of every component can be
styled through its `ui` prop.

> 0.x: the API can still change between minor versions. The Normal theme is provisional.

## Install

```sh
pnpm add @badelellc/ui
```

Peer dependencies: `vue` 3.5+, `tailwindcss` 4.3+, and `nuxt` 4 or `vite` 7/8.

## Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@badelellc/ui/nuxt'],
  css: ['~/assets/css/main.css'],
  muz: { theme: 'material', color: '#0b57d0' },
})
```

```css
/* app/assets/css/main.css */
@import "tailwindcss";
@import "@badelellc/ui";
@import "@badelellc/ui/material";
```

```vue
<template>
  <MButton icon="add" variant="tonal">
    Create
  </MButton>
</template>
```

## Vite + Vue

```ts
// muz.config.ts, shared by build and runtime
import { defineMuzConfig } from '@badelellc/ui'

export default defineMuzConfig({ theme: 'material' })
```

```ts
// vite.config.ts
import vue from '@vitejs/plugin-vue'
import muz from '@badelellc/ui/vite'
import { defineConfig } from 'vite'
import config from './muz.config'

export default defineConfig({ plugins: [vue(), muz({ ...config, color: '#0b57d0' })] })
```

```ts
// main.ts
import { createMuz } from '@badelellc/ui'
import { createApp } from 'vue'
import App from './App.vue'
import config from './muz.config'
import './main.css'

createApp(App).use(createMuz(config)).mount('#app')
```

`main.css` holds the same three imports as in Nuxt.

## Styling a part

```vue
<MSidebar :sections="sections" :ui="{ rail: 'border-e border-outline-variant', railLabel: 'font-bold' }" />
```

Keys of the components inside come under a prefix (`rail`, `railItem`, `railLabel`…).

## Extras

- `@badelellc/ui/code`: code block with syntax highlighting.
- `@badelellc/ui/geo`: geo chart with world shapes.

## License

MIT
