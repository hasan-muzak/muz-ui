import type { BuiltInTheme, RippleMode, ThemeName } from '../config'
import { DEFAULT_RIPPLE } from '../config'

/**
 * Add-on themes. Material and Normal are built in: every component imports a recipe for each.
 * An add-on theme (`@badelellc/ui/themes/fab`) lives in its own entry, so an app that does not
 * use it does not ship it. It names a built-in theme to start from and brings its own recipe for
 * the components it restyles; every other component keeps the recipe of the theme it extends.
 *
 * A recipe is found by the Material recipe it stands in for, so the components need no names:
 * `useThemeRecipe({ material: buttonMaterial, normal: buttonNormal })` looks `buttonMaterial` up.
 */

/** One restyled component: the Material recipe it replaces, and the add-on's own. */
export type ThemeRecipe = readonly [material: object, recipe: object]

export interface ThemeDefinition {
  /** What `theme` is set to, and the value of `data-mz-theme`. */
  name: string
  /**
   * The built-in theme whose recipe a component without one of its own uses. Also decides
   *  behaviour that differs between themes, such as where a field's label goes.
   */
  extends: BuiltInTheme
  /** Press feedback when the app does not choose one. @default the base theme's */
  ripple?: RippleMode
  /** Pairs from `themeRecipe()`. */
  recipes: readonly ThemeRecipe[]
}

interface RegisteredTheme {
  base: BuiltInTheme
  ripple?: RippleMode
  recipes: WeakMap<object, object>
}

const BUILT_IN = new Set<string>(['material', 'normal'])
const registry = new Map<string, RegisteredTheme>()

/**
 * Pair a component's Material recipe with the add-on's. Both have the same slots and variants:
 * build the add-on's with `tv({ extend: buttonNormal, … })` so they cannot drift apart, and the
 * parity test checks it.
 */
export function themeRecipe<R extends object>(material: R, recipe: object): ThemeRecipe {
  return [material, recipe]
}

/** Describe an add-on theme. Registering it is a separate step: `registerTheme` or `createMuz({ addons })`. */
export function defineTheme(definition: ThemeDefinition): ThemeDefinition {
  return definition
}

/** Make an add-on theme available. Safe to call more than once; the last call wins. */
export function registerTheme(definition: ThemeDefinition): void {
  if (BUILT_IN.has(definition.name))
    throw new Error(`[@badelellc/ui] "${definition.name}" is a built-in theme and cannot be replaced.`)
  registry.set(definition.name, {
    base: definition.extends,
    ripple: definition.ripple,
    recipes: new WeakMap(definition.recipes.map(([material, recipe]) => [material, recipe])),
  })
}

/** Whether an add-on theme of this name has been registered. */
export function isThemeRegistered(name: string): boolean {
  return BUILT_IN.has(name) || registry.has(name)
}

/**
 * The built-in theme a theme is, or extends. An add-on that was never registered behaves as
 * Material, the default, so a missing registration shows as the wrong look and not an error.
 */
export function baseTheme(name: ThemeName | string): BuiltInTheme {
  if (name === 'material' || name === 'normal')
    return name
  return registry.get(name)?.base ?? 'material'
}

/** Press feedback a theme has when the app does not choose one. */
export function themeRipple(name: ThemeName | string): RippleMode {
  return registry.get(name)?.ripple ?? DEFAULT_RIPPLE[baseTheme(name)]
}

/** The recipe a component uses in a theme: its own, the add-on's, or the base theme's. */
export function resolveRecipe<R>(recipes: Record<BuiltInTheme, R>, name: ThemeName | string): R {
  if (name === 'material' || name === 'normal')
    return recipes[name]
  const theme = registry.get(name)
  if (!theme)
    return recipes.material
  return (theme.recipes.get(recipes.material as object) as R | undefined) ?? recipes[theme.base]
}
