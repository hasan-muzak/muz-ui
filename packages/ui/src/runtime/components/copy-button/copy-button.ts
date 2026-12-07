import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSize, ButtonSlots, ButtonVariant } from '../button/button'
import type { TooltipSlots } from '../tooltip/tooltip'

/** Named parts that accept extra classes through the `ui` prop. */
export type CopyButtonSlots = {
  /** Around the button and what a screen reader hears. `class` goes here too. */
  root?: string
  /** The button. Its own parts follow: `buttonIcon`, `buttonLabel`, `buttonRipple`… */
  button?: string
} & PrefixedSlots<'button', ButtonSlots> & PrefixedSlots<'tooltip', TooltipSlots>

export interface CopyButtonProps {
  /** What it copies, or a function that returns it when pressed. */
  value: string | number | (() => string)
  /** What pressing it does, for a screen reader and the tooltip, such as `Copy API key`. @default 'Copy' */
  label?: string
  /** Said and shown once it has copied. @default 'Copied' */
  copiedLabel?: string
  /** How long it shows that it copied, in milliseconds. @default 1500 */
  duration?: number
  /** Emphasis of the button. @default 'text' */
  variant?: ButtonVariant
  /** As `MButton`: `xs` 28px, `sm` 36px, `md` 42px, `lg` 48px, `xl` 56px tall. @default 'xs' */
  size?: ButtonSize
  /** A tooltip with `label`, while it is only an icon. @default true */
  tooltip?: boolean
  disabled?: boolean
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CopyButtonSlots
}
