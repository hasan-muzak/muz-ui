import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { MetricFormat } from '../metric/metric'
import type { RippleSlots } from '../ripple/ripple'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type BarListSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** One row: a name and how many. */
export interface BarListItem {
  /** What is counted, such as a country. */
  label: string
  /** How many, written with `format`. */
  value: number
  /** Tells rows apart, for Vue and `@select`. @default label */
  key?: string | number
  /** Material Symbols name before the label. */
  icon?: string
  /** Makes the row a link of the app's router, through `RouterLink`. */
  to?: string | object
  /** Makes the row a link. */
  href?: string
  /** Colour of its bar, in place of `color`. */
  color?: LabelColor
}

/** Named parts that accept extra classes through the `ui` prop. */
export type BarListSlots = {
  root?: string
  /** The list item around a row, which lays it out in the columns of the list. */
  item?: string
  /** A row, which is a button or a link when it can be used. */
  row?: string
  icon?: string
  label?: string
  /** Behind the bar: all of it. */
  track?: string
  bar?: string
  value?: string
  /** Without rows: empty rows as high as `placeholderRows`, with the note in the middle. */
  empty?: string
  /** An empty row. */
  ghost?: string
  /** The box of an empty row, as high as a line. */
  ghostLabel?: string
  /** What holds the icon and the text, in the middle. */
  emptyLabel?: string
  /** The icon above the text. */
  emptyIcon?: string
  /** The text in the middle of them. */
  emptyText?: string
  /** A name or a value while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & PrefixedSlots<'skeleton', SkeletonSlots> & PrefixedSlots<'rowRipple', RippleSlots>

export interface BarListProps {
  /** The rows, largest first: they are shown in this order. */
  items?: BarListItem[] | null
  /** What the bars are a part of, such as all requests, so each shows its share. Without it the largest fills its bar. */
  total?: number
  /** How values are written: options for `Intl.NumberFormat`, or a function. Short without it: `1.01K`. */
  format?: MetricFormat
  /** Of the bars. @default 'primary' */
  color?: LabelColor
  /** Space between the rows, and their text. Takes the card's when it is in one. @default 'md' */
  size?: BarListSize
  /** Rows are on their way. Without rows there are skeletons. */
  loading?: boolean
  /** Rows that stand in while it loads, and behind `emptyText` without any, so a card is as tall as those beside it. @default 3 */
  placeholderRows?: number
  /** Shown without rows. @default 'No data' */
  emptyText?: string
  /** Material Symbols icon above `emptyText`; `false` for none. @default 'bar_chart' */
  emptyIcon?: string | false
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: BarListSlots
}
