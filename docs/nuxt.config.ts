import { fileURLToPath } from 'node:url'

const ui = (path: string): string => fileURLToPath(new URL(`../packages/ui/src/${path}`, import.meta.url))

/**
 * The documentation site. Unlike the playgrounds it runs the library from
 * SOURCE (module, components and CSS), so every edit hot-reloads here.
 */
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: [
    ui('module.ts'),
  ],
  css: ['~/assets/css/main.css'],

  // Order matters: the longer key must match first.
  alias: {
    '@badelellc/ui/code': ui('runtime/code/index.ts'),
    '@badelellc/ui/editor': ui('runtime/editor/index.ts'),
    '@badelellc/ui/geo': ui('runtime/geo/index.ts'),
    '@badelellc/ui/themes/fab': ui('runtime/themes/fab/index.ts'),
    '@badelellc/ui': ui('runtime/index.ts'),
  },

  muz: {
    theme: 'material',
    themes: ['normal', 'fab'],
    scheme: 'auto',
    icons: {
      styles: ['rounded', 'sharp'],
    },
  },

  // Demos can be edited in the page; that needs the template compiler at runtime.
  vue: { runtimeCompiler: true },

  app: {
    head: {
      title: '@badelellc/ui',
      htmlAttrs: { lang: 'en', class: 'scroll-smooth scroll-pt-20' },
    },
  },

  devServer: { port: 4000 },
  devtools: { enabled: false },
})
