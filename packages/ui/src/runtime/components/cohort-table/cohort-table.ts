import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'

/** A group that started together, such as everyone who installed in one week. */
export interface CohortRow {
  /** Tells rows apart, for Vue and `@select`. @default label */
  key?: string | number
  /** Name of the cohort, such as `Week of 7 Sept`. */
  label: string
  /** How many are in it, such as installs. Shown after the label, and what `relative="size"` divides by. */
  size?: number
  /** A value per period, in the order of `periods`. Shorter for a cohort that is too young for the later ones; `null` for one that is missing. */
  values: (number | null | undefined)[]
  /** Anything else, for the slots. */
  [key: string]: unknown
}

/** A column: how long after the start, such as `Day 7`. */
export interface CohortPeriod {
  label: string
  /** Tells columns apart. @default label */
  key?: string | number
}

/**
 * What a value is shown as:
 * - `false`: as it is, such as a revenue or a share the server worked out.
 * - `size`: a share of the cohort's `size`, for counts such as users that came back.
 * - `first`: a share of the cohort's first value, so the first period is 100%.
 */
export type CohortRelative = false | 'size' | 'first'
/** What the colours compare: all values, or those of one period, as the later ones are always smaller. */
export type CohortScale = 'table' | 'period'
export type CohortTableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** How values are written: options for `Intl.NumberFormat`, or a function. */
export type CohortFormat = Intl.NumberFormatOptions | ((value: number) => string)

/** A value with where it is, as the `cell` slot and `@select` receive it. */
export interface CohortCell {
  row: CohortRow
  /** Of the row, from 0. */
  rowIndex: number
  period: CohortPeriod
  /** Of the period, from 0. */
  periodIndex: number
  /** As in `values`. */
  value: number
  /** As shown: the share with `relative`, or the value. */
  shown: number
  /** `shown`, written with `format`. */
  text: string
  /** Where it is on the colour scale, from 0 to 1. */
  heat: number
}

/** Named parts that accept extra classes through the `ui` prop. */
export type CohortTableSlots = {
  /** Around the table and the legend. `class` goes here too. */
  root?: string
  /** Around what scrolls and the loading bar on it. */
  frame?: string
  /** What scrolls. */
  scroller?: string
  /** The `<table>`. */
  table?: string
  /** A column of a period, which lights up with the hovered cell. */
  col?: string
  /** The rows of headers, which stay at the top. */
  head?: string
  /** A header: of the names, the sizes and the periods. */
  th?: string
  /** The name of a cohort. */
  label?: string
  /** The size of a cohort. */
  size?: string
  /** The shadow at the end of the columns that stay at the start, while something is below them. */
  edge?: string
  /** A value. */
  cell?: string
  /** The row with the means. */
  summaryRow?: string
  /** A mean in that row. */
  summary?: string
  /** From low to high, above the table. */
  legend?: string
  /** The colours of the scale in it. */
  legendBar?: string
  /** The bar at the top while `loading` with rows. */
  progress?: string
  /** Over the made-up tiles without rows. */
  empty?: string
  /** The text there. */
  emptyText?: string
  /** A made-up tile without rows. */
  ghost?: string
  /** A bar while `loading` without rows. */
  skeleton?: string
} & PrefixedSlots<'progress', ProgressBarSlots> & PrefixedSlots<'skeleton', SkeletonSlots>

export interface CohortTableProps {
  /** The cohorts, the oldest first as a rule, so the young ones make a triangle at the end. */
  rows?: CohortRow[] | null
  /** Names of the columns. As many as the longest `values` when not set: `0`, `1`, `2`. */
  periods?: (string | CohortPeriod)[]
  /** What a value is shown as. @default false */
  relative?: CohortRelative
  /** How the shown values are written. A share with one decimal with `relative`. */
  format?: CohortFormat
  /** What the colours compare. @default 'table' */
  scale?: CohortScale
  /** Of the colour scale. @default 'primary' */
  color?: LabelColor
  /** A first row with the mean of each period, weighted by `size` when the cohorts have one. @default true */
  summary?: boolean
  /** Name of that row. @default 'Mean' */
  summaryLabel?: string
  /** Header of the names. @default 'Cohort' */
  cohortLabel?: string
  /** Header of the sizes, such as `Installs`. Without any `size` there is no such column. @default 'Size' */
  sizeLabel?: string
  /** A key of low to high colours above the table. */
  legend?: boolean
  /** @default 'Low' */
  lowLabel?: string
  /** @default 'High' */
  highLabel?: string
  /** Of the names, which stay at the start while the rest scrolls: a number or any CSS length. @default 128 */
  labelWidth?: number | string
  /** Scrolls up and down from this height, with the header staying at the top. A number or any CSS length. */
  maxHeight?: number | string
  /** Space in the cells, and their text: rows from 24px at `xs` to 48px at `xl`. Takes the card's when it is in one. @default 'md' */
  size?: CohortTableSize
  /** New values are on their way. Without rows, a triangle of skeletons stands in. */
  loading?: boolean
  /** Rows that stand in while it loads, and behind `emptyText` without any. @default 6 */
  placeholderRows?: number
  /** Shown without rows. @default 'No data' */
  emptyText?: string
  /** Name of the table for screen readers. */
  label?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CohortTableSlots
}
