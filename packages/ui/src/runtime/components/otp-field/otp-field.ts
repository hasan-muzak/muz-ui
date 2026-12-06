import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type OtpFieldVariant = 'outlined' | 'filled' | 'underlined'
export type OtpFieldSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type OtpCharacters = 'digits' | 'letters' | 'alphanumeric' | RegExp

/** Named parts that accept extra classes through the `ui` prop. */
export interface OtpFieldSlots {
  root?: string
  label?: string
  /** The row with the boxes. */
  cells?: string
  /** The box of one character. */
  cell?: string
  separator?: string
  support?: string
  description?: string
  error?: string
}

export interface OtpFieldProps {
  /** Number of characters. @default 6 */
  length?: number
  /** What can be in the code. A regular expression is tested with each character. @default 'digits' */
  characters?: OtpCharacters
  /** Letters become capitals. */
  uppercase?: boolean
  /** A line after every so many characters, such as `3` for `123-456`. The `separator` slot replaces it. */
  groupSize?: number
  /** The boxes touch. With `groupSize` those of a group. */
  joined?: boolean
  /** Shows dots. */
  masked?: boolean
  /** A character in the empty boxes, such as `0` or `·`. */
  placeholder?: string
  /** @default 'outlined' */
  variant?: OtpFieldVariant
  /** A light, see-through background that fits on anything. */
  surface?: boolean
  /** Accent family, while it has focus. @default 'primary' */
  color?: AccentFamily
  /** Boxes of 28 (`xs`), 36, 40, 48 and 56px (`xl`). They get narrower where there is no room. @default 'md' */
  size?: OtpFieldSize
  /** Name of the field, above it. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Text below. */
  description?: string
  /** Message in place of the description. Also marks it as invalid. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** Can be read and copied, not changed. */
  readonly?: boolean
  disabled?: boolean
  /** Shows a spinner, and the code cannot be changed, such as while it is checked. */
  loading?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode, and when `underlined`. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: OtpFieldSlots
}
