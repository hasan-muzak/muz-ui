import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'text'
export type ButtonSize = 'sm' | 'md' | 'lg'

/** Named parts of the button that accept extra classes through the `ui` prop. */
export interface ButtonSlots {
  root?: string
  label?: string
  icon?: string
}

export interface ButtonProps {
  /** Emphasis. @default 'filled' */
  variant?: ButtonVariant
  /** Accent family. @default 'primary' */
  color?: AccentFamily
  /** `sm` 28px, `md` 32px, `lg` 40px tall. @default 'md' */
  size?: ButtonSize
  /** Leading Material Symbols icon name. */
  icon?: string
  /** Trailing Material Symbols icon name. */
  trailingIcon?: string
  /** Shows a spinner (a still hourglass when animations are off) and blocks interaction. */
  loading?: boolean
  disabled?: boolean
  /** Stretch to the container's width. */
  block?: boolean
  /** Renders an anchor instead of a button. */
  href?: string
  /** Native button type. @default 'button' */
  type?: 'button' | 'submit' | 'reset'
  /** Element or component to render. Defaults to `button`, or `a` when `href` is set. */
  as?: string | object
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ButtonSlots
}
