import type { AccentFamily } from '../../color/roles'
import type { DateRange, DateUnit } from '../../utils/date'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'

/** A date, some, or a first and last one. */
export type CalendarValue = string | string[] | DateRange | null
export type CalendarSelection = 'single' | 'multiple' | 'range'
export type CalendarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface CalendarShortcut<T extends CalendarValue = CalendarValue> {
  label: string
  /** What it selects. A function is called when it is pressed, so `today` is right then. */
  value: T | (() => T)
}

/** What the `day` slot receives. */
export interface CalendarDay {
  /** `2026-12-05` */
  date: string
  /** The number, in the digits of the language. */
  label: string
  selected: boolean
  today: boolean
  disabled: boolean
}

/** What the slots below the days receive. */
export interface CalendarFooter<T = CalendarValue> {
  /** What is chosen now, which with `confirm` is not the value yet. */
  value: T
  /** How many days, months or years that are. */
  count: number
  /** `5 days`, in the language. */
  text: string
  /** It is not the value yet. */
  changed: boolean
  apply: () => void
  cancel: () => void
  /** Chooses nothing. */
  clear: () => void
}

/** Named parts that accept extra classes through the `ui` prop. */
export type CalendarSlots = {
  /** Around the shortcuts, the months and the footer. `class` goes here too. */
  root?: string
  /** The column of `shortcuts` beside the months. */
  shortcuts?: string
  /** A shortcut button. */
  shortcut?: string
  /** The months and the footer. */
  main?: string
  /** The months beside each other. */
  months?: string
  /** One month: its header and its days. */
  month?: string
  /** Above the days: the buttons and the title. */
  header?: string
  /** The month and the year together. */
  titles?: string
  /** Month and year, which open the lists of them. */
  title?: string
  /** A part of the title that opens nothing. */
  titleText?: string
  /** Buttons for the month before and after. */
  nav?: string
  /** Around the grid of the days, months or years. */
  body?: string
  /** The table of days, months or years. */
  grid?: string
  /** The name of a day above its column. */
  weekday?: string
  /** The number of a week before its row. */
  weekNumber?: string
  /** Around a day. It has the line of a range. */
  cell?: string
  /** The button of a day, month or year. */
  day?: string
  /** Below the months: the summary and the buttons. */
  footer?: string
} & PrefixedSlots<'shortcut', ButtonSlots>
& PrefixedSlots<'nav', ButtonSlots>
& PrefixedSlots<'confirm', PickerFooterSlots>

/** The parts of the row below a calendar or clock: what is chosen, and Cancel and Apply. */
export type PickerFooterSlots = {
  /** The line: the summary and the buttons. */
  root?: string
  /** What is chosen, in words. */
  summary?: string
} & PrefixedSlots<'cancel', ButtonSlots>
& PrefixedSlots<'apply', ButtonSlots>

/** What a calendar and the fields with one have in common. */
export interface CalendarOptions {
  /** What is chosen: a day `2026-12-05`, a month `2026-12` or a year `2026`. @default 'day' */
  unit?: DateUnit
  /** The first date that can be chosen. */
  min?: string
  /** The last date that can be chosen. */
  max?: string
  /** Dates that cannot be chosen: a list, or a function that says so. */
  disabledDates?: string[] | ((date: string) => boolean)
  /** Months beside each other. @default 1 */
  months?: number
  /** First day of the week: 0 is Sunday, 1 Monday. The language decides when not set. */
  firstDay?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** Names of the days: `short` is Mon, `narrow` M. @default 'short' */
  weekdays?: 'short' | 'narrow'
  /** Shows the number of each week, as ISO 8601 counts. */
  weekNumbers?: boolean
  /** Shows days of the months before and after in the empty places. */
  outsideDays?: boolean
  /** For a range: fewest days. */
  minDays?: number
  /** For a range: most days. */
  maxDays?: number
  /** For a range: it can go over dates that cannot be chosen. */
  gaps?: boolean
  /** Buttons that choose something with one press, such as the last 7 days. */
  shortcuts?: CalendarShortcut<any>[]
  /** Shows Cancel and Apply. What is chosen becomes the value with Apply. */
  confirm?: boolean
  /** Shows how much is chosen, such as `5 days`. With `confirm` when not set. */
  summary?: boolean
  /** @default 'Cancel' */
  cancelLabel?: string
  /** @default 'Apply' */
  applyLabel?: string
  /** Today, which is marked. The visitor's when not set, and only once the page runs. */
  today?: string
  /** Language tag. Inherits from the provider. */
  locale?: string
  /** Accessible name of the button that goes back. @default 'Previous' */
  previousLabel?: string
  /** Accessible name of the button that goes on. @default 'Next' */
  nextLabel?: string
}

export interface CalendarProps extends CalendarOptions, SurfaceProps {
  /** One date, a list of them, or a first and last one. @default 'single' */
  selection?: CalendarSelection
  /** @default 'primary' */
  color?: AccentFamily
  /** Day cells are 24px (`xs`), 28px, 34px, 40px or 48px (`xl`) square. @default 'md' */
  size?: CalendarSize
  /** It looks the same and nothing can be chosen. */
  readonly?: boolean
  disabled?: boolean
  /** Name in a submitted form. More than one date has more than one value. */
  name?: string
  /** Corner size of the days, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CalendarSlots
}
