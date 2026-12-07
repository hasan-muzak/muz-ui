import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

export type ProgressBarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface ProgressBarSlots {
  /** Around the header and the track. `class` goes here too. */
  root?: string
  /** The row with the label and the value. */
  header?: string
  label?: string
  value?: string
  /** The line the bar moves along. */
  track?: string
  /** The part that is done, and both bars while nobody knows how long it takes. */
  bar?: string
  /** What is loaded ahead of the bar. */
  buffer?: string
  /** Moves the bar and the rest at once. */
  mover?: string
  /** The part still to do, after a gap. */
  rest?: string
  /** The dot at the end of the track. */
  stop?: string
  /** The long one of the two bars while nobody knows how long it takes, after `bar`. */
  longBar?: string
  /** The short one, after `bar`. */
  shortBar?: string
}

export interface ProgressBarProps {
  /** How far it is, from 0 to `max`. Without one (or with `null`) it moves on and on, for when nobody knows how long it takes. */
  value?: number | null
  /** The `value` at which it is done. @default 100 */
  max?: number
  /** How far it has been prepared, such as the part of a video that is loaded. From 0 to `max`. */
  buffer?: number
  /** Text above. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Shows how far it is, at the end of the label's line. */
  showValue?: boolean
  /** Text in place of the percentage, such as `3 of 8`. Also read by screen readers. */
  valueText?: string
  /** @default 'primary' */
  color?: LabelColor
  /** `xs` 2px, `sm` 4px, `md` 6px, `lg` 10px, `xl` 16px tall. @default 'sm' */
  size?: ProgressBarSize
  /** Corner size, from the theme's shape scale. Round when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ProgressBarSlots
}
