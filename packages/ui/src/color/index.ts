/**
 * `@badelellc/ui/color`: the colour scheme, with a brand colour when there is one.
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
  generateScheme,
  generateSchemeCss,
  schemeToCss,
  schemeToTokens,
} from './generate'
export type { SchemeOptions } from './generate'
