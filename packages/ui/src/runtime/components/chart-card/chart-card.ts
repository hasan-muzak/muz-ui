import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { CardHeadingLevel, CardLookProps, CardSlots } from '../card/card'
import type { AreaChartProps, BarChartProps, ChartCursor, ChartCurve, ChartLegend, ChartSlots } from '../chart/chart'

export type ChartCardChart = 'line' | 'area' | 'bar'
/** What the legend shows beside each name, from the values that are in `data`. */
export type ChartCardSummary = 'sum' | 'average' | 'min' | 'max' | 'last'

/** Named parts that accept extra classes through the `ui` prop. */
export type ChartCardSlots = {
  /** The card. Its other parts are here too, as they are in `MCard` (`title`, `info`, `header`). */
  root?: string
  /** The chart, with its legend and axes. Its parts are `chart…` (`chartLine`, `chartLegendItem`, `chartTooltip`). */
  chart?: string
} & Omit<CardSlots, 'root'> & PrefixedSlots<'chart', ChartSlots>

export interface ChartCardProps extends
  Omit<CardLookProps, 'titleVariant' | 'color'>,
  Omit<AreaChartProps, 'sparkline' | 'cursor' | 'curve' | 'legend' | 'legendTotal' | 'height' | 'class' | 'ui'>,
  Pick<BarChartProps, 'orientation' | 'barWidth' | 'showValues'> {
  /** What is shown, such as `Requests over time`. Also the chart's name for screen readers, when there is no `label`. */
  title?: string
  /** Smaller text below the title. */
  description?: string
  /** Text of a tooltip on an icon beside the title, to say how it is counted. */
  info?: string
  /** Material Symbols name before the title. */
  icon?: string
  /** What the chart is. @default 'line' */
  chart?: ChartCardChart
  /** Between the values of a line or an area. Straight, as a dashboard has many values that go up and down, and a curve would make waves of them. @default 'linear' */
  curve?: ChartCurve
  /** What the legend shows beside each name: of all values in `data`, or a function of them. A series with its own `value` keeps it. `false` shows names only. @default 'sum' */
  summary?: ChartCardSummary | false | ((values: number[], key: string) => number)
  /** The legend begins with the sum of all values of all series, such as all requests of a stack. Written with `format`. */
  total?: boolean
  /** Where the names are. Unlike a chart alone, also for one series: its total is there. @default 'top' */
  legend?: ChartLegend
  /** Of the chart, with its legend and axes: a number or any CSS length. @default 280 */
  height?: number | string
  /** At the row that is pointed at. @default 'line', and for bars 'band' when `horizontal` */
  cursor?: ChartCursor
  /** Name of the `info` button. @default 'About this' */
  infoLabel?: string
  /** Level of the heading. @default 3 */
  headingLevel?: CardHeadingLevel
  /** Extra classes for the card. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ChartCardSlots
}
