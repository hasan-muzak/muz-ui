import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

export type BadgeVariant = 'filled' | 'tonal' | 'outlined'
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface BadgeSlots {
  root?: string
  dot?: string
  icon?: string
  label?: string
}

export interface BadgeProps {
  /** Emphasis. @default 'tonal' */
  variant?: BadgeVariant
  /** Accent family, or `neutral` for grey. @default 'primary' */
  color?: LabelColor
  /** `xs` 14px, `sm` 16px, `md` 20px, `lg` 24px, `xl` 28px tall. @default 'md' */
  size?: BadgeSize
  /** Text. Use the default slot for markup. */
  label?: string
  /** Leading Material Symbols icon name. */
  icon?: string
  /** A coloured dot before the text, for a status. */
  dot?: boolean
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: BadgeSlots
}
