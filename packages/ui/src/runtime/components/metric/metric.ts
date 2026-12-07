import type { MetricBetter, MetricChangeMode, MetricFormat } from '../../utils/metric'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { CardHeadingLevel, CardLookProps, CardSlots } from '../card/card'
import type { ChartColor, ChartCurve, ChartFill, ChartRow, ChartSlots } from '../chart/chart'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TooltipSlots } from '../tooltip/tooltip'

export type { MetricBetter, MetricChangeMode, MetricFormat }
export type MetricChart = 'area' | 'line' | 'bar'
/** `skeleton` stands in for the numbers, for the first load. `progress` keeps them and shows a bar at the top, for newer ones. */
export type MetricLoader = 'skeleton' | 'progress'

/** Named parts that accept extra classes through the `ui` prop. */
export type MetricSlots = {
  /** The card. Its other parts are here too, as they are in `MCard` (`title`, `info`, `header`), but for `description`. */
  root?: string
  /** Around the numbers, the meter and the description, in the card's padding. */
  content?: string
  /** The value with its unit, the limit and the change. */
  figure?: string
  value?: string
  unit?: string
  /** `/ 1K` after the value, with `max`. */
  limit?: string
  /** The change, and its arrow. Its tooltip is `changeTooltip` (`changeTooltipArrow`). */
  change?: string
  changeIcon?: string
  /** The bar below, with `max`, and its skeleton. Its parts are `meter…` (`meterBar`). */
  meter?: string
  /** Stands in for the value and the change while it is loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
  description?: string
  /** What is below the content, from edge to edge. Its parts are `chart…` (`chartLine`, `chartArea`). */
  chart?: string
  /** `No data` on the chart. */
  empty?: string
} & Omit<CardSlots, 'root' | 'description'> & PrefixedSlots<'changeTooltip', TooltipSlots> & PrefixedSlots<'meter', ProgressBarSlots> & PrefixedSlots<'skeleton', SkeletonSlots> & PrefixedSlots<'chart', ChartSlots>

export interface MetricProps extends Omit<CardLookProps, 'layout' | 'titleVariant' | 'color'> {
  /** What is counted, such as `Total requests`. Use the `title` slot for markup. */
  title?: string
  /** A number is written with `format`, text as it is. Without one there is a `-`. */
  value?: number | string | null
  /** The value of the time before, to show how it changed. */
  previous?: number | null
  /** How the change is written. `false` leaves it out. @default 'percent' */
  change?: MetricChangeMode | false
  /** Which way is good, so a rise of errors is red. @default 'higher' */
  better?: MetricBetter
  /** How numbers are written: options for `Intl.NumberFormat`, or a function. @default short, as `1.01K` */
  format?: MetricFormat
  /** After the value, a bit apart, for what `Intl.NumberFormat` does not know, such as `req/s`. */
  unit?: string
  /** Smaller text below the value. */
  description?: string
  /** Text of a tooltip on an icon beside the title, to say how it is counted. */
  info?: string
  /** Material Symbols name before the title. */
  icon?: string
  /** A limit, such as that of a plan. Shows `/ max` and a bar that turns orange from 80% and red when it is reached. */
  max?: number
  /** Values for a small chart below: numbers, or rows with `x` and `y`. It shows the shape only, without a tooltip: the value is above it. Empty, it says `emptyText`. */
  trend?: (number | null)[] | ChartRow[]
  /** Field of a row of `trend` with the time. @default 'time' */
  x?: string
  /** Field of a row of `trend` with the value. @default 'value' */
  y?: string
  /** What the chart is. @default 'area' */
  chart?: MetricChart
  /** Of the chart: a number or any CSS length. @default 48 */
  chartHeight?: number | string
  /** How thick the line of `line` and `area` is, in pixels, from 1 to 4. @default 2 */
  lineWidth?: number
  /** How the line of `line` and `area` goes from value to value. `smooth` never goes past one. @default 'smooth' */
  curve?: ChartCurve
  /** What is below the line of `area`. @default 'gradient' */
  fill?: ChartFill
  /** A dot at every value of `line` and `area`. */
  points?: boolean
  /** A broken line, such as for a forecast. */
  dashed?: boolean
  /** Draw the line on where a value is missing. */
  connect?: boolean
  /** Where the chart's values begin. `auto` is close to the smallest, so small changes show. @default 0 */
  chartMin?: number | 'auto'
  /** Where the chart's values end. A bit above the largest when not set. */
  chartMax?: number | 'auto'
  /** Widest a bar of `bar` gets: a number or any CSS length. @default 32 */
  barWidth?: number | string
  /** Corners at the end of a bar of `bar`, from the theme's shape scale. The theme decides when not set. */
  barRadius?: Radius
  /** Of the chart and the bar of `max`. @default 'primary' */
  color?: ChartColor
  /** New values are on their way. See `loader`. */
  loading?: boolean
  /** How `loading` looks. @default 'skeleton' */
  loader?: MetricLoader
  /** On a chart without values. @default 'No data' */
  emptyText?: string
  /** In the tooltip of the change, before the old value. @default 'Before' */
  previousLabel?: string
  /** Read by screen readers for a rise. @default 'Up' */
  upLabel?: string
  /** Read by screen readers for a fall. @default 'Down' */
  downLabel?: string
  /** Name of the `info` button. @default 'About this' */
  infoLabel?: string
  /** Makes all of it a button, for `@click`, such as to open the details. */
  pressable?: boolean
  /** Makes all of it a link of the app's router, through `RouterLink`. */
  to?: string | object
  /** Makes all of it a link. */
  href?: string
  /** Level of the heading. @default 3 */
  headingLevel?: CardHeadingLevel
  /** Extra classes for the card. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: MetricSlots
}
