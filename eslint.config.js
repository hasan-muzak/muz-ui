import antfu from '@antfu/eslint-config'

export default antfu(
  {
    vue: true,
    typescript: true,
    formatters: false,
    ignores: [
      '**/dist',
      '**/.nuxt',
      '**/.output',
      '**/*.md',
      'packages/ui/src/runtime/css/tokens/*.css',
    ],
  },
  {
    rules: {
      // Components are prefixed (MButton), single-word file names are fine.
      'vue/multi-word-component-names': 'off',
      // Library code must work without Nuxt auto-imports and without Node globals.
      'node/prefer-global/process': 'off',
    },
  },
  {
    // Demo sources are shown to readers as written: keep one component per line.
    files: ['docs/app/demos/**/*.vue'],
    rules: {
      'vue/singleline-html-element-content-newline': 'off',
    },
  },
)
