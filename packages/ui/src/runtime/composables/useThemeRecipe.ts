import type { ComputedRef } from 'vue'
import type { ThemeName } from '../config'
import { computed } from 'vue'
import { useMuzContext } from './useMuz'

/** Pick the recipe that belongs to the theme in effect for this component. */
export function useThemeRecipe<R>(recipes: Record<ThemeName, R>): ComputedRef<R> {
  const { theme } = useMuzContext()
  return computed(() => recipes[theme.value])
}
