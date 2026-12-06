import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

export type AlertVariant = 'tonal' | 'filled' | 'outlined' | 'elevated' | 'text'
export type AlertSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AlertLayout = 'stacked' | 'inline'
export type AlertLive = 'assertive' | 'polite' | 'off'

/** Named parts of the alert that accept extra classes through the `ui` prop. */
export interface AlertSlots {
  root?: string
  inner?: string
  icon?: string
  body?: string
  content?: string
  title?: string
  description?: string
  actions?: string
  close?: string
}

export interface AlertProps extends SurfaceProps {
  /** Emphasis. `tonal` for most messages, `filled` for the ones that must be seen. @default 'tonal' */
  variant?: AlertVariant
  /** Accent family. Also selects the default icon and how the alert is announced. @default 'info' */
  color?: AccentFamily
  /** Text is 12px at `xs` and `sm`, 14px at `md`, 16px at `lg` and 18px at `xl`. A one-line alert is about 34px, 38px, 46px, 58px or 74px tall. @default 'md' */
  size?: AlertSize
  /** Short headline. */
  title?: string
  /** Message text. Use the default slot for links, lists or other markup. */
  description?: string
  /** Material Symbols name. Chosen from `color` when not set; `false` removes the icon. */
  icon?: string | false
  /** Shows a close button. */
  closable?: boolean
  /** Accessible name of the close button. @default 'Dismiss' */
  closeLabel?: string
  /** Where actions go: `stacked` under the text, `inline` at the end of the row (they wrap under it when space runs out). @default 'stacked' */
  layout?: AlertLayout
  /** Full-bleed strip for the top of a page or panel: square corners and only a bottom border. */
  banner?: boolean
  /**
   * How assistive technology announces the alert when it appears: `assertive` interrupts,
   * `polite` waits, `off` is for messages that are part of the page.
   * Defaults to `assertive` for `error` and `polite` for everything else.
   */
  live?: AlertLive
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AlertSlots
}

/** Severity must not depend on colour alone, so each status has its own glyph. */
export const ALERT_ICONS: Record<AccentFamily, string> = {
  primary: 'info',
  secondary: 'info',
  tertiary: 'info',
  info: 'info',
  success: 'check_circle',
  warning: 'warning',
  error: 'error',
}

export const ALERT_ROLES: Record<AlertLive, string> = {
  assertive: 'alert',
  polite: 'status',
  off: 'note',
}
