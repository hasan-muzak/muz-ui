import type { AccentFamily, ColorScheme, ColorTokenName, RoleColors } from '../runtime/color/roles'
import type { ThemeName } from '../runtime/config'
import { argbFromHex, Blend, Hct, hexFromArgb, TonalPalette } from '@material/material-color-utilities'
import { COLOR_ROLES } from '../runtime/color/roles'

export interface SchemeOptions {
  /** Which theme's attribute the CSS is scoped to. Both themes share one palette. */
  theme?: ThemeName
  /** Brand colour (hex) for the primary family. Without one, primary is the text colour: near black in light, near white in dark. */
  seed?: string
  /** Source colour of the tertiary family. */
  tertiary?: string
  /** Source colours for the status families. */
  error?: string
  success?: string
  warning?: string
  info?: string
  /** Shift the status colours towards the seed hue. Off by default: it can turn amber reddish. */
  harmonize?: boolean
  /** Final per-role overrides, applied after generation. */
  overrides?: {
    light?: Partial<RoleColors>
    dark?: Partial<RoleColors>
  }
}

const DEFAULT_SOURCES = {
  tertiary: '#6b4de3',
  error: '#d93025',
  success: '#1e8e3e',
  warning: '#e37400',
  info: '#1a73e8',
}

const hex = (argb: number): string => hexFromArgb(argb)

type NeutralRoles = Omit<RoleColors, `${'tertiary' | 'error' | 'success' | 'warning' | 'info'}${'' | '-container'}` | `on-${'tertiary' | 'error' | 'success' | 'warning' | 'info'}${'' | '-container'}`>

/**
 * The palette: greys without a hue. The page is a step darker than the cards on it in both
 * schemes (#f5f5f5 under white, #121213 under #1a1a1b), and the window a sidebar sits on is
 * white in light and the darkest in dark. Primary is the text colour, so a primary button is
 * near black in light and near white in dark. Taken from a reference the user chose.
 */
const NEUTRAL: Record<'light' | 'dark', NeutralRoles> = {
  light: {
    'background': '#f5f5f5',
    'surface': '#ffffff',
    'surface-dim': '#f5f5f5',
    'surface-bright': '#ffffff',
    'surface-container-lowest': '#ffffff',
    'surface-container-low': '#ffffff',
    'surface-container': '#f5f5f5',
    'surface-container-high': '#f0f0f0',
    'surface-container-highest': '#e9e9ea',
    'on-surface': '#1f1f21',
    'on-surface-variant': '#5c5c5e',
    'outline': '#80838a',
    'outline-variant': '#e7e7e7',
    'inverse-surface': '#1f1f21',
    'inverse-on-surface': '#f5f5f5',
    'inverse-primary': '#e3e4e6',
    'scrim': '#000000',
    'shadow': '#000000',
    'primary': '#1f1f21',
    'on-primary': '#ffffff',
    'primary-container': '#e9e9ea',
    'on-primary-container': '#1f1f21',
    'secondary': '#5c5c5e',
    'on-secondary': '#ffffff',
    'secondary-container': '#e7e7e7',
    'on-secondary-container': '#1a1a1a',
  },
  dark: {
    'background': '#121213',
    'surface': '#1a1a1b',
    'surface-dim': '#121213',
    'surface-bright': '#1f1f21',
    'surface-container-lowest': '#09090a',
    'surface-container-low': '#1e1e20',
    'surface-container': '#232325',
    'surface-container-high': '#28282a',
    'surface-container-highest': '#2e2e31',
    'on-surface': '#e3e4e6',
    'on-surface-variant': '#959597',
    'outline': '#6e6e72',
    'outline-variant': '#272728',
    'inverse-surface': '#e3e4e6',
    'inverse-on-surface': '#1a1a1b',
    'inverse-primary': '#1f1f21',
    'scrim': '#000000',
    'shadow': '#000000',
    'primary': '#e3e4e6',
    'on-primary': '#121213',
    'primary-container': '#2e2e31',
    'on-primary-container': '#e3e4e6',
    'secondary': '#b4b4b7',
    'on-secondary': '#121213',
    'secondary-container': '#232325',
    'on-secondary-container': '#f7f7f8',
  },
}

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
  lightTone = 40,
): Pick<RoleColors, F | `on-${F}` | `${F}-container` | `on-${F}-container`> {
  const tones = isDark
    ? [80, 20, 30, 90]
    : [lightTone, 100, 90, 10]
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

function sourcePalette(source: string, seed: number | undefined, harmonize: boolean): TonalPalette {
  const argb = argbFromHex(source)
  const hct = Hct.fromInt(harmonize && seed !== undefined
    ? Blend.harmonize(argb, seed)
    : argb)
  return TonalPalette.fromHueAndChroma(hct.hue, Math.max(hct.chroma, 48))
}

function roles(options: SchemeOptions, isDark: boolean): RoleColors {
  const seed = options.seed === undefined
    ? undefined
    : argbFromHex(options.seed)
  const harmonize = options.harmonize ?? false
  const family = <F extends AccentFamily>(name: F & keyof typeof DEFAULT_SOURCES) =>
    accentFromPalette(name, sourcePalette(options[name] ?? DEFAULT_SOURCES[name], seed, harmonize), isDark)

  // A brand colour keeps its own tone in light when that is dark enough to carry white text.
  let brand = {}
  if (seed !== undefined) {
    const source = Hct.fromInt(seed)
    const palette = TonalPalette.fromHueAndChroma(source.hue, Math.max(source.chroma, 48))
    brand = {
      ...accentFromPalette('primary', palette, isDark, Math.min(Math.max(source.tone, 35), 50)),
      'inverse-primary': hex(palette.tone(isDark ? 40 : 80)),
    }
  }

  return {
    ...NEUTRAL[isDark ? 'dark' : 'light'],
    ...brand,
    ...family('tertiary'),
    ...family('error'),
    ...family('success'),
    ...family('warning'),
    ...family('info'),
  }
}

/** A full light and dark colour scheme: the neutral palette, with a brand colour when given. */
export function generateScheme(options: SchemeOptions = {}): ColorScheme {
  return {
    light: {
      ...roles(options, false),
      ...options.overrides?.light,
    },
    dark: {
      ...roles(options, true),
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
