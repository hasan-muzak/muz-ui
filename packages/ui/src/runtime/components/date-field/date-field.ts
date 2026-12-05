import type { DateRange } from '../../utils/date'
import type { CalendarOptions } from '../calendar/calendar'
import type { ClockOptions, ClockVariant } from '../clock/clock'
import type { FieldProps, FieldSlots } from '../field/field'

/** Why a date or time is not right. `{date}` and `{count}` are replaced. */
export interface DateMessages {
  /** A part of it is missing. */
  incomplete?: string
  /** There is no such day, as 31 February. */
  invalid?: string
  /** Before `min`. */
  min?: string
  /** After `max`. */
  max?: string
  /** One of `disabledDates` or `disabledTimes`, or a range with one in it. */
  taken?: string
  /** The end is before the start. */
  order?: string
  /** Fewer than `minDays`. */
  minDays?: string
  /** More than `maxDays`. */
  maxDays?: string
}

/** What the slots in the panel receive. */
export interface DateFooter<T = string | DateRange | null> {
  /** What is chosen now, which with `confirm` is not the value yet. `null` while something is missing. */
  value: T
  /** `5 days`, or the date and time, in the language. */
  text: string
  /** It can be applied. */
  changed: boolean
  /** Makes it the value and closes the panel. */
  apply: () => void
  /** Closes the panel. The value stays. */
  cancel: () => void
  /** Chooses nothing. */
  clear: () => void
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface DateFieldSlots extends FieldSlots {
  /** The panel with the calendar and the clock. */
  panel?: string
  calendar?: string
  clock?: string
  footer?: string
}

/** What all fields with a date or time have. */
export interface DateInputProps extends Omit<FieldProps, 'ui'> {
  /** Order of the parts, such as `DD.MM.YYYY HH:mm` or `hh:mm A`. The language decides when not set. */
  format?: string
  /** Language tag. Inherits from the provider. */
  locale?: string
  /** Shown while it is empty and without focus. Its parts, as `MM/DD/YYYY`, when not set. */
  placeholder?: string
  /** Shows a button that empties it. */
  clearable?: boolean
  /** Accessible name of that button. @default 'Clear' */
  clearLabel?: string
  /** The button and the panel to choose from. Without it, it can only be typed. @default true */
  picker?: boolean
  /** Accessible name of the button that opens the panel. @default 'Choose' */
  pickerLabel?: string
  /** A press anywhere in the field opens the panel as well. For a range when not set. */
  openOnPress?: boolean
  /** Texts for what is wrong with a date or time, in place of the English ones. */
  messages?: DateMessages
  /** Extra classes per part. */
  ui?: DateFieldSlots
}

/** What fields with a range have. */
export interface RangeInputProps {
  /** A field for each end, beside each other. `startLabel` and `endLabel` are then their labels. */
  split?: boolean
  /** Name of the first end. @default 'Start' */
  startLabel?: string
  /** Name of the second end. @default 'End' */
  endLabel?: string
}

/** A time in a field that also has a date. */
export interface DateTimeOptions extends ClockOptions {
  /** A time as well: the value is `2026-12-05T14:30`. */
  time?: boolean
  /** How a time is chosen. @default 'columns' */
  clock?: ClockVariant
  /** With `time`: the value is a moment, as `2026-12-05T11:30:00.000Z`, and is shown as the clocks in this zone do. `Europe/Istanbul`, or `local` for the visitor's. */
  timeZone?: string
}

export interface DateFieldProps extends DateInputProps, DateTimeOptions, Omit<CalendarOptions, 'locale' | 'minDays' | 'maxDays' | 'gaps'> {}

export interface DateRangeFieldProps extends DateInputProps, RangeInputProps, DateTimeOptions, Omit<CalendarOptions, 'locale' | 'months'> {
  /** Months beside each other. On a phone there is one. 2 when not set, and 1 with a `time`. */
  months?: number
}
