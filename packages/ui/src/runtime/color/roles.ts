/**
 * The colour contract. Every theme (Material, Normal, and anything added later)
 * must provide a light and a dark value for each of these roles. Components,
 * layouts, charts and code blocks only ever reference roles, never raw colours.
 *
 * The set is the Material 3 role list plus three status families
 * (success / warning / info) that SaaS UIs need and M3 leaves to "custom colours",
 * and `background`, the page under the cards, which M3 no longer has.
 */
export const ACCENT_FAMILIES = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
] as const

export type AccentFamily = (typeof ACCENT_FAMILIES)[number]

/** Each accent family expands to four roles. */
export type AccentRole<F extends string = AccentFamily>
  = | F
    | `on-${F}`
    | `${F}-container`
    | `on-${F}-container`

export const SURFACE_ROLES = [
  /** The page, under cards and panes: a step darker than `surface` in both schemes. */
  'background',
  'surface',
  'surface-dim',
  'surface-bright',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'on-surface',
  'on-surface-variant',
  'outline',
  'outline-variant',
  'inverse-surface',
  'inverse-on-surface',
  'inverse-primary',
  'scrim',
  'shadow',
] as const

export type SurfaceRole = (typeof SURFACE_ROLES)[number]

export type ColorRole = AccentRole | SurfaceRole

export const COLOR_ROLES: readonly ColorRole[] = [
  ...ACCENT_FAMILIES.flatMap(
    family => [
      family,
      `on-${family}`,
      `${family}-container`,
      `on-${family}-container`,
    ] as const,
  ),
  ...SURFACE_ROLES,
]

/** The custom property that carries a role. */
export type ColorTokenName = `--mz-color-${ColorRole}`

/** One hex value per role, for a single scheme. */
export type RoleColors = Record<ColorRole, string>

/** A complete colour scheme: both light and dark values for every role. */
export interface ColorScheme {
  light: RoleColors
  dark: RoleColors
}
