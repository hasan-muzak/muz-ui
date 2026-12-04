import type { ColorSchemeController, MuzConfig, MuzContext, ResolvedScheme, SchemePreference } from '../config'
import { computed, inject, ref } from 'vue'
import { DEFAULT_ICONS, DEFAULT_RIPPLE, MUZ_CONFIG, MUZ_CONTEXT, MUZ_SCHEME } from '../config'

/** Used when a component renders without `createMuz()` installed (tests, quick demos). */
function fallbackContext(): MuzContext {
  return {
    theme: ref('material'),
    shape: ref('rounded'),
    ripple: ref(DEFAULT_RIPPLE.material),
    disableAnimation: ref(false),
    locale: ref('en'),
    icons: ref({ ...DEFAULT_ICONS }),
    defaults: ref({}),
    portal: ref({ layers: [], defaults: {} }),
  }
}

/** The settings in effect where the calling component sits (nearest `<MProvider>`, else the app). */
export function useMuzContext(): MuzContext {
  return inject(MUZ_CONTEXT, undefined) ?? fallbackContext()
}

/**
 * App-level settings. Writable: `useMuzConfig().theme = 'normal'`.
 * Returns `undefined` if `createMuz()` is not installed.
 */
export function useMuzConfig(): MuzConfig | undefined {
  return inject(MUZ_CONFIG, undefined)
}

/** Read and change the colour scheme: `const { isDark, toggle, preference } = useColorScheme()`. */
export function useColorScheme(): ColorSchemeController {
  const scheme = inject(MUZ_SCHEME, undefined)
  if (scheme)
    return scheme
  const preference = ref<SchemePreference>('auto')
  const resolved = computed<ResolvedScheme>(() => (preference.value === 'dark'
    ? 'dark'
    : 'light'))
  const isDark = computed({
    get: () => resolved.value === 'dark',
    set: (dark) => { preference.value = dark ? 'dark' : 'light' },
  })
  return {
    preference,
    resolved,
    isDark,
    toggle: () => { isDark.value = !isDark.value },
  }
}
