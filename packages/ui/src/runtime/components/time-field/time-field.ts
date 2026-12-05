import type { ClockOptions, ClockVariant } from '../clock/clock'
import type { DateInputProps, RangeInputProps } from '../date-field/date-field'

export interface TimeFieldProps extends DateInputProps, ClockOptions {
  /** The first time there is, as `09:00`. */
  min?: string
  /** The last time there is. */
  max?: string
  /** How it is chosen. @default 'columns' */
  clock?: ClockVariant
  /** Shows Cancel and Apply. What is chosen becomes the value with Apply. */
  confirm?: boolean
  /** Shows what is chosen, of a range how long it is. With `confirm` a range does when not set. */
  summary?: boolean
  /** @default 'Cancel' */
  cancelLabel?: string
  /** @default 'Apply' */
  applyLabel?: string
}

export interface TimeRangeFieldProps extends TimeFieldProps, RangeInputProps {
  /** The end can be on the next day: `22:00` to `06:00`. */
  overnight?: boolean
}
