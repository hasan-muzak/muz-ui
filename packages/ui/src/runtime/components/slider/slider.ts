import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

/** A number, or two for a range. */
export type SliderValue = number | [number, number]
export type SliderVariant = 'line' | 'bar'
export type SliderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type SliderOrientation = 'horizontal' | 'vertical'
export type SliderValueLabel = 'auto' | 'always' | 'never'
export type SliderValuePlacement = 'top' | 'bottom'

export interface SliderMark {
  value: number
  label?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface SliderSlots {
  /** All of it: header, line and the row below. */
  root?: string
  /** The row with the label and the value. */
  header?: string
  label?: string
  value?: string
  /** The icons and the line between them. */
  row?: string
  /** The icon of `icon` or `trailingIcon`. */
  icon?: string
  /** What can be pressed. */
  control?: string
  /** The line with its pieces and marks. */
  rail?: string
  /** A piece of the line. The part that is filled has `data-filled`. */
  track?: string
  thumb?: string
  /** The native range input in a thumb, which nobody sees. */
  input?: string
  /** The value above a thumb. */
  bubble?: string
  mark?: string
  markLabel?: string
  /** The row below the line. */
  support?: string
  description?: string
  /** The message of `error`, with its icon. */
  error?: string
  errorIcon?: string
  errorText?: string
}

export interface SliderProps {
  /** @default 0 */
  min?: number
  /** @default 100 */
  max?: number
  /** Distance between two values. With `marks` only the values of `marks` are possible. @default 1 */
  step?: number | 'marks'
  /** Dots on the line: `true` for each step, or a list of values, with a `label` if they should have one. */
  marks?: boolean | (number | SliderMark)[]
  /** Where the filled part starts, such as `0` from -50 to 50. `min` when not set. Not for a range. */
  origin?: number
  /** For a range: how close the two can come to each other. @default 0 */
  minDistance?: number
  /** `line` is thin with a round thumb, `bar` thick with an upright one. @default 'line' */
  variant?: SliderVariant
  /** A vertical one is 12rem tall, unless a class says something else. @default 'horizontal' */
  orientation?: SliderOrientation
  /** The value above the thumb: while it is used, always or never. @default 'auto' */
  valueLabel?: SliderValueLabel
  /** Whether the value is above or below the thumb. At a vertical one it is always beside it. @default 'top' */
  valuePlacement?: SliderValuePlacement
  /** Options of `Intl.NumberFormat`, or a function, for the value wherever it is shown or read. */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** Shows the value at the end of the label's line. */
  showValue?: boolean
  /** @default 'primary' */
  color?: AccentFamily
  /** Thumb, line and text: `xs` the thinnest with 11px text, up to `xl` with 16px text. @default 'md' */
  size?: SliderSize
  /** How thick the line is: a number (`4` is `0.25rem`) or any CSS length. `size` decides when not set. */
  trackSize?: number | string
  /** How large the thumb is, across the line: a number (`16` is `1rem`) or any CSS length. `size` decides when not set. */
  thumbSize?: number | string
  /** How long the thumb is, along the line. As `thumbSize` with `line`, and 4 with `bar`, when not set. */
  thumbWidth?: number | string
  /** Material Symbols icon before the line. */
  icon?: string
  /** Material Symbols icon after the line. */
  trailingIcon?: string
  /** Name of the field, above it. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** For a range: accessible name of the first thumb. @default 'From' */
  startLabel?: string
  /** For a range: accessible name of the second thumb. @default 'To' */
  endLabel?: string
  /** Text below. */
  description?: string
  /** Message in place of the description. Also marks it as invalid. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  /** It looks the same and cannot be moved. */
  readonly?: boolean
  disabled?: boolean
  /** Name in a submitted form. A range has two values with it. */
  name?: string
  /** Corner size of the thumb and the line, from the theme's shape scale. Round when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SliderSlots
}
