import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { RippleSlots } from '../ripple/ripple'

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'text'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts of the button that accept extra classes through the `ui` prop. */
export type ButtonSlots = {
  /** The button or link. `class` goes here too. */
  root?: string
  /** The text, around the default slot. */
  label?: string
  /** Both icons, and the spinner while it is busy. */
  icon?: string
  /** The icon before the label only, after `icon`. */
  leadingIcon?: string
  /** The icon after the label only, after `icon`. */
  trailingIcon?: string
} & PrefixedSlots<'ripple', RippleSlots> & PrefixedSlots<'spinner', SpinnerSlots>

export interface ButtonProps {
  /** Emphasis. @default 'filled' */
  variant?: ButtonVariant
  /** Accent family. @default 'primary' */
  color?: AccentFamily
  /** `xs` 28px, `sm` 36px, `md` 42px, `lg` 48px, `xl` 56px tall, as fields are. @default 'md' */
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
  /**
   * Makes it a link of the app: `NuxtLink` in Nuxt, `RouterLink` in a Vue app with vue-router,
   * an anchor without a router. An address such as `https://…` is an external link.
   */
  to?: string | object
  /** Renders an anchor instead of a button. */
  href?: string
  /** Native button type. @default 'button' */
  type?: 'button' | 'submit' | 'reset'
  /** Element or component to render. Defaults to `button`, or the link that `to` or `href` makes. */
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
