import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type FieldVariant = 'outlined' | 'filled' | 'underlined' | 'text'
export type FieldSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type FieldLabelPlacement = 'floating' | 'top' | 'start'

/** Named parts that accept extra classes through the `ui` prop. */
export interface FieldSlots {
  root?: string
  label?: string
  /** The box with everything that is on one line. */
  container?: string
  /** The line around the box, or below it. */
  outline?: string
  /** Icon or slot before the text. */
  leading?: string
  prefix?: string
  /** The native input. */
  input?: string
  suffix?: string
  /** Buttons, spinner, icon and slot after the text. */
  trailing?: string
  /** The row below the box. */
  support?: string
  description?: string
  error?: string
  counter?: string
}

/** What every field has, whatever is filled in. */
export interface FieldProps {
  /** `outlined` has a line around it, `filled` a background, `underlined` a line below. `text` has nothing until the pointer or focus is there, for editing in place. @default 'outlined' */
  variant?: FieldVariant
  /** A light, see-through background that fits on anything: a dialog, a card, the page. It replaces the variant's own background and keeps its line. With `variant="text"` there is no line until it has focus. */
  surface?: boolean
  /** Accent family, while it has focus. @default 'primary' */
  color?: AccentFamily
  /** `xs` 28px, `sm` 36px, `md` 42px, `lg` 48px, `xl` 56px tall, as buttons are. With a floating label inside, `filled` and `underlined` are 40px (`xs`), 44px, 48px, 56px and 64px (`xl`). @default 'md' */
  size?: FieldSize
  /** Name of the field. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** `floating` is inside and moves out of the way, `top` is above, `start` is beside. Material's are floating, Normal's above, when not set. */
  labelPlacement?: FieldLabelPlacement
  /** Text below the field. */
  description?: string
  /** Message in place of the description. Also marks it as invalid. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** Can be read and copied, not changed. Still part of a submitted form. */
  readonly?: boolean
  disabled?: boolean
  /** Shows a spinner at the end. It can still be changed; add `readonly` to prevent that. */
  loading?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Material Symbols icon before the text. */
  icon?: string | false
  /** Material Symbols icon after the text. */
  trailingIcon?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode, and when `underlined`. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FieldSlots
}

/** What a field of text has. */
export interface TextProps extends FieldProps {
  /** Example of what to fill in. With a floating label it shows while the field has focus. */
  placeholder?: string
  /** Characters at most. */
  maxlength?: number
  /** Shows how many characters there are, and how many there can be with `maxlength`. */
  counter?: boolean
  /** Shows a button that empties it. */
  clearable?: boolean
  /** Accessible name of that button. @default 'Clear' */
  clearLabel?: string
}
