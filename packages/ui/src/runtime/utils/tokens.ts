import type { IconConfig, TokenOverrides } from '../config'
import { DEFAULT_ICONS } from '../config'

export type CssVars = Record<`--${string}`, string>

/** `{ 'color-primary': '#0b6' }` → `{ '--mz-color-primary': '#0b6' }`. */
export function tokensToVars(tokens: TokenOverrides | undefined): CssVars {
  const vars: CssVars = {}
  if (!tokens)
    return vars
  for (const [name, value] of Object.entries(tokens)) {
    if (value === undefined || value === null || value === '')
      continue
    const property: `--${string}` = name.startsWith('--')
      ? name as `--${string}`
      : `--mz-${name}`
    // A pair follows the scheme where it is used, as the built-in colours do.
    vars[property] = Array.isArray(value)
      ? `light-dark(${value[0]}, ${value[1]})`
      : String(value)
  }
  return vars
}

/**
 * Icon settings as custom properties. At the document root, values equal to
 * the CSS defaults are skipped; a nested provider passes `all` so it can reset
 * a value its parent changed.
 */
export function iconVars(icons: Partial<IconConfig> | undefined, all = false): CssVars {
  const vars: CssVars = {}
  if (!icons)
    return vars
  if (icons.weight !== undefined && (all || icons.weight !== DEFAULT_ICONS.weight))
    vars['--mz-icon-weight'] = String(icons.weight)
  if (icons.grade !== undefined && (all || icons.grade !== DEFAULT_ICONS.grade))
    vars['--mz-icon-grade'] = String(icons.grade)
  if (icons.fill !== undefined && (all || icons.fill !== DEFAULT_ICONS.fill))
    vars['--mz-icon-fill'] = icons.fill ? '1' : '0'
  return vars
}

/** Custom properties → an inline `style` string (for SSR head attributes). */
export function varsToStyle(vars: CssVars): string {
  return Object.entries(vars).map(([name, value]) => `${name}:${value}`).join(';')
}
