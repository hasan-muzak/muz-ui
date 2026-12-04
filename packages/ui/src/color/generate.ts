import type { DynamicScheme } from '@material/material-color-utilities'
import type { AccentFamily, ColorScheme, ColorTokenName, RoleColors } from '../runtime/color/roles'
import type { ThemeName } from '../runtime/config'
import {
  argbFromHex,
  Blend,
  Hct,
  hexFromArgb,
  SchemeContent,
  SchemeExpressive,
  SchemeFidelity,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeTonalSpot,
  SchemeVibrant,
  TonalPalette,
} from '@material/material-color-utilities'
import { COLOR_ROLES } from '../runtime/color/roles'

export type MaterialVariant
  = | 'tonal-spot'
    | 'neutral'
    | 'vibrant'
    | 'expressive'
    | 'fidelity'
    | 'content'
    | 'monochrome'

export interface SchemeOptions {
  /** Which theme's role mapping to use. */
  theme?: ThemeName
  /** Brand colour (hex). Everything else is derived from it. */
  seed?: string
  /** Material only: how the seed is turned into palettes. */
  variant?: MaterialVariant
  /** Material only: -1 (reduced) … 0 (standard) … 1 (high contrast). */
  contrast?: number
  /** Source colours for the status families. */
  success?: string
  warning?: string
  info?: string
  /** Normal only: error source colour (Material derives its own). */
  error?: string
  /** Shift status colours towards the seed hue. Off by default: it can turn amber reddish. */
  harmonize?: boolean
  /** Final per-role overrides, applied after generation. */
  overrides?: {
    light?: Partial<RoleColors>
    dark?: Partial<RoleColors>
  }
}

export const DEFAULT_SEEDS: Record<ThemeName, string> = {
  /** Material 3 baseline purple. */
  material: '#6750a4',
  /** Provisional until the Normal theme references are supplied. */
  normal: '#1a66ff',
}

const DEFAULT_STATUS = {
  success: '#1e8e3e',
  warning: '#e37400',
  info: '#1a73e8',
  error: '#d93025',
}

const MATERIAL_SCHEMES = {
  'tonal-spot': SchemeTonalSpot,
  'neutral': SchemeNeutral,
  'vibrant': SchemeVibrant,
  'expressive': SchemeExpressive,
  'fidelity': SchemeFidelity,
  'content': SchemeContent,
  'monochrome': SchemeMonochrome,
} satisfies Record<MaterialVariant, new (source: Hct, isDark: boolean, contrast: number) => DynamicScheme>

const hex = (argb: number): string => hexFromArgb(argb)

/**
 * Most hues run out of sRGB at tone 90 and land near chroma 15, but green can
 * reach 60 and turns neon. Capping light containers keeps the families equally
 * strong. Only chroma changes, so contrast (which depends on tone) does not.
 */
const LIGHT_CONTAINER_MAX_CHROMA = 24

/** The four roles of an accent family, taken from one tonal palette. */
function accentFromPalette<F extends AccentFamily>(
  family: F,
  palette: TonalPalette,
  isDark: boolean,
): Pick<RoleColors, F | `on-${F}` | `${F}-container` | `on-${F}-container`> {
  const tones = isDark
    ? [80, 20, 30, 90]
    : [40, 100, 90, 10]
  const [color, on, rawContainer, onContainer] = tones.map(tone => hex(palette.tone(tone))) as [string, string, string, string]
  const container = isDark
    ? rawContainer
    : hex(TonalPalette.fromHueAndChroma(palette.hue, Math.min(palette.chroma, LIGHT_CONTAINER_MAX_CHROMA)).tone(90))
  return {
    [family]: color,
    [`on-${family}`]: on,
    [`${family}-container`]: container,
    [`on-${family}-container`]: onContainer,
  } as Pick<RoleColors, F | `on-${F}` | `${F}-container` | `on-${F}-container`>
}

function statusPalette(source: string, seed: number, harmonize: boolean): TonalPalette {
  const argb = argbFromHex(source)
  const hct = Hct.fromInt(harmonize
    ? Blend.harmonize(argb, seed)
    : argb)
  return TonalPalette.fromHueAndChroma(hct.hue, Math.max(hct.chroma, 48))
}

function materialRoles(seed: number, isDark: boolean, options: SchemeOptions): RoleColors {
  const Scheme = MATERIAL_SCHEMES[options.variant ?? 'tonal-spot']
  const s = new Scheme(Hct.fromInt(seed), isDark, options.contrast ?? 0)
  const harmonize = options.harmonize ?? false

  return {
    'primary': hex(s.primary),
    'on-primary': hex(s.onPrimary),
    'primary-container': hex(s.primaryContainer),
    'on-primary-container': hex(s.onPrimaryContainer),
    'secondary': hex(s.secondary),
    'on-secondary': hex(s.onSecondary),
    'secondary-container': hex(s.secondaryContainer),
    'on-secondary-container': hex(s.onSecondaryContainer),
    'tertiary': hex(s.tertiary),
    'on-tertiary': hex(s.onTertiary),
    'tertiary-container': hex(s.tertiaryContainer),
    'on-tertiary-container': hex(s.onTertiaryContainer),
    'error': hex(s.error),
    'on-error': hex(s.onError),
    'error-container': hex(s.errorContainer),
    'on-error-container': hex(s.onErrorContainer),
    ...accentFromPalette('success', statusPalette(options.success ?? DEFAULT_STATUS.success, seed, harmonize), isDark),
    ...accentFromPalette('warning', statusPalette(options.warning ?? DEFAULT_STATUS.warning, seed, harmonize), isDark),
    ...accentFromPalette('info', statusPalette(options.info ?? DEFAULT_STATUS.info, seed, harmonize), isDark),
    'surface': hex(s.surface),
    'surface-dim': hex(s.surfaceDim),
    'surface-bright': hex(s.surfaceBright),
    'surface-container-lowest': hex(s.surfaceContainerLowest),
    'surface-container-low': hex(s.surfaceContainerLow),
    'surface-container': hex(s.surfaceContainer),
    'surface-container-high': hex(s.surfaceContainerHigh),
    'surface-container-highest': hex(s.surfaceContainerHighest),
    'on-surface': hex(s.onSurface),
    'on-surface-variant': hex(s.onSurfaceVariant),
    'outline': hex(s.outline),
    'outline-variant': hex(s.outlineVariant),
    'inverse-surface': hex(s.inverseSurface),
    'inverse-on-surface': hex(s.inverseOnSurface),
    'inverse-primary': hex(s.inversePrimary),
    'scrim': hex(s.scrim),
    'shadow': hex(s.shadow),
  }
}

/**
 * Normal theme: a flat, neutral dashboard look. Greys carry almost no chroma,
 * surfaces are white (light) / near-black (dark), and the seed is used close
 * to its original tone so the brand colour stays recognisable.
 *
 * PROVISIONAL: the tone choices are placeholders until the reference
 * screenshots for this theme are supplied. Only this function needs to change.
 */
function normalRoles(seed: number, isDark: boolean, options: SchemeOptions): RoleColors {
  const source = Hct.fromInt(seed)
  const harmonize = options.harmonize ?? false
  const primary = TonalPalette.fromHueAndChroma(source.hue, Math.max(source.chroma, 48))
  const neutral = TonalPalette.fromHueAndChroma(source.hue, 3)
  const tertiary = TonalPalette.fromHueAndChroma((source.hue + 60) % 360, Math.max(source.chroma * 0.6, 32))
  const n = (light: number, dark: number): string => hex(neutral.tone(isDark ? dark : light))

  // Keep the brand tone in light mode when it is dark enough to carry white text.
  const brandTone = Math.min(Math.max(source.tone, 35), 50)
  const p = (light: number, dark: number): string => hex(primary.tone(isDark ? dark : light))

  return {
    'primary': p(brandTone, 75),
    'on-primary': p(100, 10),
    'primary-container': p(94, 22),
    'on-primary-container': p(25, 90),
    'secondary': n(35, 80),
    'on-secondary': n(100, 15),
    'secondary-container': n(93, 20),
    'on-secondary-container': n(15, 90),
    ...accentFromPalette('tertiary', tertiary, isDark),
    ...accentFromPalette('error', statusPalette(options.error ?? DEFAULT_STATUS.error, seed, harmonize), isDark),
    ...accentFromPalette('success', statusPalette(options.success ?? DEFAULT_STATUS.success, seed, harmonize), isDark),
    ...accentFromPalette('warning', statusPalette(options.warning ?? DEFAULT_STATUS.warning, seed, harmonize), isDark),
    ...accentFromPalette('info', statusPalette(options.info ?? DEFAULT_STATUS.info, seed, harmonize), isDark),
    'surface': n(100, 7),
    'surface-dim': n(94, 5),
    'surface-bright': n(100, 16),
    'surface-container-lowest': n(100, 4),
    'surface-container-low': n(98, 9),
    'surface-container': n(96, 11),
    'surface-container-high': n(94, 14),
    'surface-container-highest': n(91, 18),
    'on-surface': n(12, 93),
    'on-surface-variant': n(42, 68),
    'outline': n(62, 45),
    'outline-variant': n(88, 22),
    'inverse-surface': n(15, 92),
    'inverse-on-surface': n(96, 15),
    'inverse-primary': p(80, 40),
    'scrim': '#000000',
    'shadow': '#000000',
  }
}

/** Build a full light + dark colour scheme for a theme from a single seed colour. */
export function generateScheme(options: SchemeOptions = {}): ColorScheme {
  const theme = options.theme ?? 'material'
  const seed = argbFromHex(options.seed ?? DEFAULT_SEEDS[theme])
  const build = theme === 'normal'
    ? normalRoles
    : materialRoles
  return {
    light: {
      ...build(seed, false, options),
      ...options.overrides?.light,
    },
    dark: {
      ...build(seed, true, options),
      ...options.overrides?.dark,
    },
  }
}

/**
 * Scheme → custom properties. Each value is a `light-dark()` pair, so the
 * active scheme is chosen by the `color-scheme` property with no JavaScript.
 */
export function schemeToTokens(scheme: ColorScheme): Record<ColorTokenName, string> {
  const tokens = {} as Record<ColorTokenName, string>
  for (const role of COLOR_ROLES) {
    const light = scheme.light[role]
    const dark = scheme.dark[role]
    tokens[`--mz-color-${role}`] = light === dark
      ? light
      : `light-dark(${light}, ${dark})`
  }
  return tokens
}

/** Scheme → a CSS rule. The default selector scopes it to one theme. */
export function schemeToCss(scheme: ColorScheme, selector: string): string {
  const lines = Object.entries(schemeToTokens(scheme)).map(([name, value]) => `  ${name}: ${value};`)
  return `${selector} {\n${lines.join('\n')}\n}\n`
}

/** Convenience: options → CSS scoped to that theme's `data-mz-theme` attribute. */
export function generateSchemeCss(options: SchemeOptions = {}): string {
  const theme = options.theme ?? 'material'
  return schemeToCss(generateScheme(options), `[data-mz-theme="${theme}"]`)
}
