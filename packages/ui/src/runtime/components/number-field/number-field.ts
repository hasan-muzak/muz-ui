import type { FieldProps, FieldSlots, TextProps } from '../field/field'

export type NumberFieldControls = 'stacked' | 'split' | 'none'

export interface NumberFieldSlots extends FieldSlots {
  /** The element around the buttons, or around each of them with `split`. */
  steps?: string
  /** Both buttons. */
  step?: string
}

export interface NumberFieldProps extends Omit<FieldProps, 'ui'>, Pick<TextProps, 'placeholder' | 'clearable' | 'clearLabel'> {
  /** The smallest number. Without a negative one, phones show a keyboard without a minus. */
  min?: number
  /** The largest number. */
  max?: number
  /** How much the buttons and arrow keys change it. Other numbers can still be typed. 1, or 0.01 for a percentage, when not set. */
  step?: number
  /** Digits after the decimal separator, at most. As many as the currency or `step` has when not set. */
  decimals?: number
  /** Options of `Intl.NumberFormat`, such as `{ style: 'currency', currency: 'TRY' }`. A currency, unit or percent sign is shown beside the number. */
  format?: Intl.NumberFormatOptions
  /** Language tag that decides the separators. Inherits from the provider. */
  locale?: string
  /** A number outside `min` and `max` becomes the nearest one when the field is left. Turn it off to show an error instead. @default true */
  clamp?: boolean
  /** `stacked` has two small buttons at the end, `split` one on each side. @default 'stacked' */
  controls?: NumberFieldControls
  /** Accessible name of the button that makes it larger. @default 'Increase' */
  incrementLabel?: string
  /** Accessible name of the button that makes it smaller. @default 'Decrease' */
  decrementLabel?: string
  /** Text before the number. Replaces what `format` puts there. */
  prefix?: string
  /** Text after the number. Replaces what `format` puts there. */
  suffix?: string
  /** Extra classes per part. */
  ui?: NumberFieldSlots
}
