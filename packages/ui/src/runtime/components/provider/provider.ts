import type { ComponentDefaults, IconConfig, ResolvedScheme, RippleMode, ShapeName, ThemeName, TokenOverrides } from '../../config'

export interface ProviderProps {
  /** Switch theme for this subtree. Its CSS must be imported. */
  theme?: ThemeName
  /** Force a colour scheme for this subtree (e.g. a dark sidebar in a light app). */
  scheme?: ResolvedScheme
  shape?: ShapeName
  ripple?: RippleMode
  /** Turn animations off for everything inside, or back on with `false`. */
  disableAnimation?: boolean
  /** Language tag for numbers inside, such as `tr` or `en-GB`. */
  locale?: string
  icons?: Partial<IconConfig>
  /** Default props for components inside, merged over the parent's. */
  defaults?: ComponentDefaults
  /** Raw token overrides: `{ 'color-primary': '#00b96b', 'shape-md': '2px' }`. */
  tokens?: TokenOverrides
  /**
   * Keep these settings out of dialogs opened inside, which follow the next provider up.
   * For the parts of a component, such as smaller buttons in a toolbar.
   */
  local?: boolean
  /** Element to render. It uses `display: contents`, so it adds no box. @default 'div' */
  as?: string
}
