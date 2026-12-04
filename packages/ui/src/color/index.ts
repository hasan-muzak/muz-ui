/**
 * `@muz/ui/color` — build a colour scheme from a brand colour.
 *
 * Used by the Nuxt module and Vite plugin at build time. Import it in app code
 * only when schemes must be generated in the browser (e.g. per-tenant branding);
 * it bundles Google's material-color-utilities.
 */
export {
  ACCENT_FAMILIES,
  COLOR_ROLES,
  SURFACE_ROLES,
} from '../runtime/color/roles'
export type {
  AccentFamily,
  AccentRole,
  ColorRole,
  ColorScheme,
  ColorTokenName,
  RoleColors,
  SurfaceRole,
} from '../runtime/color/roles'
export type { ThemeName } from '../runtime/config'
export {
  DEFAULT_SEEDS,
  generateScheme,
  generateSchemeCss,
  schemeToCss,
  schemeToTokens,
} from './generate'
export type { MaterialVariant, SchemeOptions } from './generate'
