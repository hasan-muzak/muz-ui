import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

export type ProgressCircleSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Width, where 16 is `1rem`. Also needed to draw it, so it is not a class. */
export const CIRCLE_SIZE: Record<ProgressCircleSize, number> = {
  xs: 16,
  sm: 24,
  md: 40,
  lg: 56,
  xl: 80,
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface ProgressCircleSlots {
  /** Around the circle. `class` goes here too. */
  root?: string
  /** The drawing of both circles. */
  svg?: string
  /** The full circle behind. */
  track?: string
  /** The part that is done. */
  bar?: string
  /** What is in the middle. */
  content?: string
  /** The hourglass that stands for it while animations are off. */
  icon?: string
}

export interface ProgressCircleProps {
  /** How far it is, from 0 to `max`. Without one (or with `null`) it moves on and on, for when nobody knows how long it takes. */
  value?: number | null
  /** The `value` at which it is done. @default 100 */
  max?: number
  /** Shows how far it is, in the middle. There is room from `md`. */
  showValue?: boolean
  /** Text in place of the percentage, such as `3/8`. Also read by screen readers. */
  valueText?: string
  /** @default 'primary' */
  color?: LabelColor
  /** `xs` 16px, `sm` 24px, `md` 40px, `lg` 56px, `xl` 80px, or a number (`64` is `4rem`). @default 'md' */
  size?: ProgressCircleSize | number
  /** Thickness of the line, in the unit of `size`. A twelfth of the size when not set, and at least 2. */
  thickness?: number
  /** Leave out the pale circle behind it. */
  hideTrack?: boolean
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ProgressCircleSlots
}
