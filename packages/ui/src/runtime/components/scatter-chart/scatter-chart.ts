import type { ClassValue } from '../../utils/tv'
import type { ChartFormat, ChartLegend, ChartLegendSlots, ChartRow, ChartSeries, ChartTooltipSlots } from '../chart/chart'

/** Named parts of a scatter chart that accept extra classes through the `ui` prop. */
export interface ScatterChartSlots extends ChartLegendSlots, ChartTooltipSlots {
  root?: string
  /** The axes and the plot, in a grid. */
  body?: string
  /** The values of `y`, at the side. */
  yAxis?: string
  /** The values of `x`, below the plot. */
  xAxis?: string
  /** A value on an axis. */
  tick?: string
  /** `xLabel` below the axis and `yLabel` above it, when they are set. */
  axisTitle?: string
  /** Where the points are. It is the focus ring and fades while loading. */
  plot?: string
  /** A line behind the points, at a value of either axis. */
  grid?: string
  /** The two lines through the point that is pointed at. */
  cursor?: string
  /** The layer with the points. */
  marks?: string
  /** A point, or a bubble with `size`. */
  point?: string
  /** A line from `references`. */
  reference?: string
  referenceLabel?: string
  /** What shows without points, with `emptyText`. */
  empty?: string
  emptyLabel?: string
}

/** A line across the plot, at a value of `x` or of `y`. */
export interface ScatterChartReference {
  /** Across, at this value of `y`, such as a limit. */
  y?: number
  /** Up, at this value of `x`, such as a target. */
  x?: number
  label?: string
  /** @default 'neutral' */
  color?: ChartSeries['color']
}

/** A point with where it came from, as the tooltip, `@select` and `v-model:active` know it. */
export interface ScatterChartPoint {
  /** Its place among the points that are shown, from the least `x` to the most. */
  index: number
  /** Its row in `data`. */
  row: ChartRow
  /** The key of its series: its value of `groupBy`, or `y`. */
  series: string
  x: number
  y: number
  size: number | null
}

export interface ScatterChartProps {
  /** A row for each point. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field with the value along the bottom. */
  x: string
  /** Field with the value up the side. */
  y: string
  /** Field with a third value, which makes the points bubbles: their area grows with it. */
  size?: string
  /** Field with the name of a point, at the top of its tooltip. */
  name?: string
  /** Field whose value puts a point in a series, each with its colour and an entry in the legend. */
  groupBy?: string
  /** Names and colours of the series, by their value of `groupBy`, in the order of the legend. Others follow. */
  series?: (string | ChartSeries)[]
  /** Name for screen readers, such as `Latency and errors by service`. */
  label?: string
  /** What `x` is, under its axis and in the tooltip. The field's name in the tooltip when not set. */
  xLabel?: string
  /** What `y` is, above its axis and in the tooltip. The field's name in the tooltip when not set. */
  yLabel?: string
  /** What `size` is, in the tooltip. The field's name when not set. */
  sizeLabel?: string
  /** Of all of it, with the axes and the legend: a number or any CSS length, also `100%`. @default 280 */
  height?: number | string
  /** How `y` is written: options for `Intl.NumberFormat`, or a function. Large numbers are short on the axis: `12.5K`. */
  format?: ChartFormat
  /** How `x` is written, as `format`. */
  xFormat?: ChartFormat
  /** How `size` is written, as `format`. */
  sizeFormat?: ChartFormat
  /** Where `y` begins. `auto` is close to the least value. @default 'auto' */
  min?: number | 'auto'
  /** Where `y` ends. A bit above the most when not set. */
  max?: number | 'auto'
  /** Where `x` begins. `auto` is close to the least value. @default 'auto' */
  xMin?: number | 'auto'
  /** Where `x` ends. A bit past the most when not set. */
  xMax?: number | 'auto'
  /** About how many lines there are for `y`. @default 4 */
  ticks?: number
  /** About how many lines there are for `x`. @default 5 */
  xTicks?: number
  /** Show the values of `x`. @default true */
  xAxis?: boolean
  /** Show the values of `y`. @default true */
  yAxis?: boolean
  /** Show the lines behind. @default true */
  grid?: boolean
  /** Names of the series. Pressing one hides it. @default shown for more than one series */
  legend?: ChartLegend
  /** Show the values of the point that is pointed at. @default true */
  tooltip?: boolean
  /** Lines through the point that is pointed at, to both axes. @default true */
  cursor?: boolean
  /** Lines at a value of `x` or `y`. */
  references?: ScatterChartReference[]
  /** Radius of the least bubble, and of every point without `size`, in pixels. @default 4 */
  minRadius?: number
  /** Radius of the largest bubble, in pixels. @default 24 */
  maxRadius?: number
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without points. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ScatterChartSlots
}
