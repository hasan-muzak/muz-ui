import { fileURLToPath } from 'node:url'
import muz from '@badelellc/ui/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const ui = (path: string): string => fileURLToPath(new URL(`../../packages/ui/src/runtime/${path}`, import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    // Build-time options. Runtime options live in muz.config.ts.
    muz({
      theme: 'material',
      themes: ['normal'],
      icons: {
        styles: ['rounded', 'sharp'],
      },
    }),
  ],
  resolve: {
    // Point at the library source so edits hot-reload. A real app needs none of this.
    alias: [
      {
        find: /^@muz\/ui\/material$/,
        replacement: ui('css/material.css'),
      },
      {
        find: /^@muz\/ui\/normal$/,
        replacement: ui('css/normal.css'),
      },
      {
        find: /^@muz\/ui\/css\/(.*)$/,
        replacement: ui('css/$1'),
      },
      {
        find: /^@muz\/ui$/,
        replacement: ui('index.ts'),
      },
    ],
  },
})
