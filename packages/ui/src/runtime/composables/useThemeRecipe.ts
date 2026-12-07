import type { ComputedRef } from 'vue'
import type { BuiltInTheme } from '../config'
import { computed } from 'vue'
import { resolveRecipe } from '../utils/themes'
import { useMuzContext } from './useMuz'

/**
 * Pick the recipe that belongs to the theme in effect for this component. An add-on theme
 * (`utils/themes.ts`) brings its own recipe or uses the one of the built-in theme it extends.
 */
export function useThemeRecipe<R>(recipes: Record<BuiltInTheme, R>): ComputedRef<R> {
  const { theme } = useMuzContext()
  return computed(() => resolveRecipe(recipes, theme.value))
}
