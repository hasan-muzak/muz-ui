import { defineMuzConfig } from '@badelellc/ui'

/** One source of truth: read by vite.config.ts (build time) and main.ts (runtime). */
export default defineMuzConfig({
  theme: 'material',
  scheme: 'auto',
  shape: 'rounded',
})
