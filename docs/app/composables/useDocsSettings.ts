import type { RippleMode, SchemePreference, ShapeName, ThemeName } from '@badelellc/ui'
import type { WritableComputedRef } from 'vue'

export interface DocsSettingRefs {
  theme: WritableComputedRef<ThemeName>
  scheme: WritableComputedRef<SchemePreference>
  shape: WritableComputedRef<ShapeName>
  ripple: WritableComputedRef<RippleMode>
  animated: WritableComputedRef<boolean>
}

/**
 * The settings of the whole site, as values a control can bind: theme, colour scheme, shape,
 * ripple and animations. Every demo follows them unless it sets its own.
 */
export function useDocsSettings(): DocsSettingRefs {
  const config = useMuzConfig()!
  const { preference } = useColorScheme()

  const theme = computed<ThemeName>({
    get: () => config.theme ?? 'material',
    set: (value) => {
      config.theme = value
    },
  })
  return {
    theme,
    scheme: computed<SchemePreference>({
      get: () => preference.value,
      set: (value) => {
        preference.value = value
      },
    }),
    shape: computed<ShapeName>({
      get: () => config.shape ?? 'rounded',
      set: (value) => {
        config.shape = value
      },
    }),
    ripple: computed<RippleMode>({
      get: () => config.ripple ?? (theme.value === 'material'
        ? 'wave'
        : 'none'),
      set: (value) => {
        config.ripple = value
      },
    }),
    animated: computed({
      get: () => !config.disableAnimation,
      set: (value) => {
        config.disableAnimation = !value
      },
    }),
  }
}
