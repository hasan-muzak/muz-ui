import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

/** One entry of `data`: any object. `x` and `series` say which of its fields are shown. */
export type ChartRow = Record<string, any>
/** A colour of the theme, a number from 1 to 8 for one of the chart colours, or any CSS colour. */
export type ChartColor = LabelColor | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | (string & {})
export type ChartXType = 'time' | 'number' | 'category'
export type ChartCurve = 'smooth' | 'linear' | 'step'
/** `true` puts values on each other, `percent` shows the share each has. */
export type ChartStack = boolean | 'percent'
export type ChartFill = 'gradient' | 'solid'
export type ChartCursor = 'line' | 'band' | false
export type ChartLegend = boolean | 'top' | 'bottom'
export type ChartFormat = Intl.NumberFormatOptions | ((value: number, place: 'axis' | 'tooltip') => string)

export interface ChartSeries {
  /** Field of a row with the value. */
  key: string
  /** Shown in the legend and the tooltip. The key when not set. */
  name?: string
  /** The next chart colour when not set, and `primary` for a series that is alone. */
  color?: ChartColor
  /** A broken line, for what is not quite the same: a forecast, or last month. */
  dashed?: boolean
  /** How thick its line is, in place of `lineWidth`. */
  width?: number
  /** Shown beside the name in the legend, such as a total. */
  value?: string
}

/** A line across the chart, at a value or at a row. */
export interface ChartReference {
  /** At this value, such as a limit. */
  y?: number
  /** At this row or moment, such as a release. */
  x?: string | number | Date
  label?: string
  /** @default 'neutral' */
  color?: ChartColor
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface ChartSlots {
  root?: string
  legend?: string
  legendItem?: string
  body?: string
  xAxis?: string
  yAxis?: string
  plot?: string
  grid?: string
  cursor?: string
  line?: string
  area?: string
  bar?: string
  dot?: string
  empty?: string
  tooltip?: string
}

export interface ChartTooltipItem {
  key: string
  name: string
  /** As CSS. */
  color: string
  value: number | null
  text: string
  /** With `stacked`: the part of the whole, from 0 to 1. */
  share?: number
}
export interface ChartTooltipScope {
  index: number
  row: ChartRow
  title: string
  items: ChartTooltipItem[]
  /** With `stacked`: of all that are shown. */
  total?: string
}

/** What every chart has. */
export interface ChartProps {
  /** Rows in the order they are shown. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field with the date, number or name of a row. */
  x: string
  /** Fields with the values, or objects with a `key` and more. */
  series: string | (string | ChartSeries)[]
  /** Name for screen readers, such as `Requests per day`. */
  label?: string
  /** Of all of it, with the axes and the legend: a number or any CSS length, also `100%`. @default 240, and 48 as `sparkline` */
  height?: number | string
  /** How values are written: options for `Intl.NumberFormat`, or a function. Large numbers are short on the axis: `12.5K`. */
  format?: ChartFormat
  /** What `x` is. Found out when not set: text such as `2026-12-05` and `Date`s are times. Use `time` for timestamps. */
  xType?: ChartXType
  /** How `x` is written, in place of what fits the language and the time between the rows. */
  xFormat?: (value: any, place: 'axis' | 'tooltip') => string
  /** Time zone for `Date`s and text with a zone. Not the visitor's, which the server does not know. @default 'UTC' */
  timeZone?: string
  /** Where the values begin. `auto` is close to the smallest one. @default 0 */
  min?: number | 'auto'
  /** Where the values end. A bit above the largest one when not set. */
  max?: number | 'auto'
  /** About how many lines there are for the values. @default 4 */
  ticks?: number
  /** Show the axis with the rows. @default true */
  xAxis?: boolean
  /** Show the axis with the values. @default true */
  yAxis?: boolean
  /** Show the lines behind. @default true */
  grid?: boolean
  /** Names of the series. Pressing one hides it. @default shown for more than one series */
  legend?: ChartLegend
  /** Show the values while pointing at the chart. @default true */
  tooltip?: boolean
  /** Lines at a value or a row. */
  references?: ChartReference[]
  /** Only the shape, for a small card or a table: no axes, grid or legend. */
  sparkline?: boolean
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without values. @default 'No data' */
  emptyText?: string
  /** Name of the sum in the tooltip of a stack. @default 'Total' */
  totalLabel?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ChartSlots
}

export interface LineChartProps extends ChartProps {
  /** `smooth` never goes past a value. @default 'smooth' */
  curve?: ChartCurve
  /** How thick the lines are, in pixels. A series can have its own `width`. @default 2 */
  lineWidth?: number
  /** Show a dot at every value. */
  points?: boolean
  /** Draw the line on where a value is missing. */
  connect?: boolean
  /** A line at the row that is pointed at. @default 'line' */
  cursor?: 'line' | false
}

export interface AreaChartProps extends LineChartProps {
  /** Put the series on each other. `percent` shows the share each has. */
  stacked?: ChartStack
  /** What is below the line. `solid` when `stacked`. @default 'gradient' */
  fill?: ChartFill
}

export interface BarChartProps extends ChartProps {
  /** Put the series on each other in place of side by side. `percent` shows the share each has. */
  stacked?: ChartStack
  /** Bars from the start to the end, for names that need room. @default 'vertical' */
  orientation?: 'vertical' | 'horizontal'
  /** At the row that is pointed at: a line behind the bar, or a `band` around it. @default 'line', and 'band' when `horizontal` */
  cursor?: ChartCursor
  /** Widest a bar gets: a number or any CSS length. @default 32 */
  barWidth?: number | string
  /** Show the value at the end of each bar, where there is room. */
  showValues?: boolean
  /** Corners at the end of a bar, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
}

/** What the engine behind the three is given. */
export type ChartSettings = ChartProps & Partial<Omit<LineChartProps, keyof ChartProps | 'cursor'> & Omit<AreaChartProps, keyof LineChartProps> & Omit<BarChartProps, keyof ChartProps>>
