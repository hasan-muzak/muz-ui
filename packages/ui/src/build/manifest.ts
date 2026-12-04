/**
 * What the package exposes for auto-import. Kept by hand and checked by a test
 * against `runtime/index.ts`, so a new component cannot be forgotten here.
 */

/** Component base names; the public name is `M` + base (MButton). */
export const COMPONENTS = ['Button', 'Icon', 'Provider', 'Ripple'] as const

export const COMPOSABLES = [
  'useColorScheme',
  'useDefaults',
  'useMuzConfig',
  'useMuzContext',
  'useThemeRecipe',
] as const

export const PACKAGE_NAME = '@muz/ui'

/**
 * Regle (form validation) helpers that are auto-imported. Mirrors what
 * `@regle/nuxt` registers, so Nuxt and plain Vite apps behave the same.
 * Individual rules (`required`, `email` …) are imported explicitly from
 * `@regle/rules` to avoid common-name collisions.
 */
export const REGLE_IMPORTS = {
  '@regle/core': [
    'useRegle',
    'inferRules',
    'createRule',
    'defineRegleConfig',
    'useCollectScope',
    'useScopedRegle',
  ],
  '@regle/rules': [
    'withAsync',
    'withMessage',
    'withParams',
    'withTooltip',
  ],
}
