import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  // `src/module.ts` and `src/runtime/**` are handled by @nuxt/module-builder.
  entries: [
    './src/vite',
    { input: './src/color/index', name: 'color' },
  ],
  // Peer dependencies: never bundle their code or their types.
  externals: ['vite', 'nuxt', 'vue', 'tailwindcss'],
  rollup: {
    // Its published ESM has extensionless imports that Node cannot resolve, and
    // the Nuxt module runs it in Node. Bundle it instead of importing it.
    inlineDependencies: ['@material/material-color-utilities'],
  },
  hooks: {
    // Ship CSS exactly as written. The default minifier removes Tailwind
    // directives it does not understand (`@custom-variant { … @slot }`).
    'mkdist:entry:options': (_ctx, _entry, options) => {
      options.postcss = false
    },
  },
})
