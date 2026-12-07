# @badelellc/ui

A personal Vue 3 / Nuxt 4 UI framework: Material and Normal themes, light and
dark schemes, Tailwind CSS v4, VueUse, Material Symbols, Regle.

- **[project.md](./project.md)** — goals, architecture, decisions, roadmap.
- **[CLAUDE.md](./CLAUDE.md)** — working rules.

## Develop

```sh
pnpm install
pnpm dev:docs   # documentation site   (http://localhost:4000)
pnpm dev        # Vite SPA playground  (http://localhost:5173)
pnpm dev:nuxt   # Nuxt SSR playground  (http://localhost:3000)
pnpm check      # lint + build + typecheck + test
```

No global pnpm? Use `npx pnpm@12.26.0 <command>`.

## Use in an app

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

Plain Vite + Vue setup is in [project.md §6](./project.md#6-usage).
