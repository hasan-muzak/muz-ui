import type { GeoFeatureCollection, GeoFeatureField, GeoKey, GeoProjectionLike, GeoProjectionName, GeoScale } from '../../utils/geo'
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

/** The parts of a chart's legend, in every chart that has one. */
export interface ChartLegendSlots {
  /** The ripple of a legend entry that turns its series on and off. */
  legendRipple?: string
  /** Its spreading wave. */
  legendRippleWave?: string
  /** The list of the names of the series. */
  legend?: string
  /** The sum before the names, from `legendTotal`. */
  legendTotal?: string
  /** The list item around a name. It lays out as if it were not there (`contents`). */
  legendEntry?: string
  /** A name, which is a button: pressing it hides its series. */
  legendItem?: string
  /** The mark of a series' colour, in the legend and in the tooltip. */
  swatch?: string
  /** The name of a series. */
  legendName?: string
  /** A value beside a name, such as `ChartSeries.value` or a slice's. */
  legendValue?: string
}

/** The parts of a chart's tooltip. */
export interface ChartTooltipSlots {
  /** The box that follows the pointer. */
  tooltip?: string
  /** The row it is about, such as the day, at its top. */
  tooltipTitle?: string
  /** The names and values together. */
  tooltipItems?: string
  tooltipName?: string
  tooltipValue?: string
  /** The line with the sum of a stack, below the values. */
  tooltipTotal?: string
  /** The sum on that line. */
  tooltipTotalValue?: string
  /** The mark of a series' colour, in the legend and in the tooltip. */
  swatch?: string
}

/** Named parts of a line, area and bar chart that accept extra classes through the `ui` prop. */
export interface ChartSlots extends ChartLegendSlots, ChartTooltipSlots {
  root?: string
  /** The axes and the plot, in a grid. */
  body?: string
  /** The values at its side (the axis below, as `xAxis`, when `horizontal`). */
  yAxis?: string
  /** A value or a name on an axis. */
  tick?: string
  /** The rows below the plot (the names beside it, as `yAxis`, when `horizontal`). */
  xAxis?: string
  /** The box of a row's name beside the bars of a `horizontal` chart. */
  rowName?: string
  /** Its text. */
  rowNameText?: string
  /** Where the marks are drawn. It is the focus ring and fades while loading. */
  plot?: string
  /** A line behind the marks, at a value. */
  grid?: string
  /** The line or the band at the row that is pointed at. */
  cursor?: string
  /** The layer with the bars, or the dots. */
  marks?: string
  /** Of a bar chart: the place of a row, with its bars. */
  band?: string
  /** A series' bars in a row: one, or a stack. */
  column?: string
  bar?: string
  /** The value over a bar, with `showValues`. */
  value?: string
  /** The drawing with the lines and the areas. */
  shapes?: string
  /** Of an area chart: the filled part of a series. */
  area?: string
  /** Of an area chart's `gradient` fill: its colour at the line, and at the bottom. */
  gradientStart?: string
  gradientEnd?: string
  line?: string
  /** A point on a line, with `points`, or at the row that is pointed at. */
  dot?: string
  /** A line from `references`. */
  reference?: string
  referenceLabel?: string
  /** What shows without values: a made-up line with `emptyText` over it. */
  empty?: string
  /** The made-up line. */
  ghost?: string
  /** The text over it. */
  emptyLabel?: string
  /** The mark of a series' colour, in the legend and in the tooltip. */
  swatch?: string
  /** The box that follows the pointer. */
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
  /** First in the legend, named `totalLabel`, such as the sum of all series. */
  legendTotal?: string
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

/** Named parts of a donut chart that accept extra classes through the `ui` prop. */
export interface DonutChartSlots extends ChartLegendSlots, ChartTooltipSlots {
  root?: string
  /** The box with the donut. It is the focus ring and fades while loading. */
  plot?: string
  /** The drawing, over all of the box. */
  canvas?: string
  /** What draws the donut in, as with a pencil, while it appears. */
  sweep?: string
  /** A slice, around its path. */
  slice?: string
  /** The grey ring without values. */
  emptyShape?: string
  /** The middle: the whole, or the slice that is pointed at. Without values, `emptyText`. */
  center?: string
  centerValue?: string
  centerLabel?: string
  /** `emptyText` in the middle. */
  emptyLabel?: string
  /** A slice's share beside its name in the legend. */
  legendShare?: string
  /** A name of the legend when it is a column beside the donut (`legend: 'end'`), with `legendItem`. */
  legendRow?: string
}
/** What is in the middle of a donut: the whole, or a slice. */
export interface DonutChartTotal {
  name: string
  value: number
  text: string
}
export interface DonutChartSelection {
  name: string
  value: number
  /** Not there for the slice with the rest. */
  row?: ChartRow
}

export interface DonutChartProps {
  /** A row for each slice, in the order they are shown. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field with the name of a slice. @default 'name' */
  x?: string
  /** Field with its value. @default 'value' */
  series?: string
  /** Colours in the order of the rows, or by name: `{ Chrome: 1, Others: 'neutral' }`. The chart colours when not set. */
  colors?: ChartColor[] | Record<string, ChartColor>
  /** Name for screen readers, such as `Visits by country`. */
  label?: string
  /** How wide it is: a number or any CSS length. Never wider than its place. @default 200 */
  size?: number | string
  /** How much of the radius is filled, in percent. `100` is a pie. @default 30 */
  thickness?: number
  /** The upper half of a circle. */
  half?: boolean
  /** Corners of the slices. Always square in `sharp` mode. @default 'xs' */
  radius?: Radius
  /** Most slices there are. The smallest of the others are one together. @default 8 */
  max?: number
  /** Name of the slice with the rest. @default 'Others' */
  othersLabel?: string
  /** How values are written: options for `Intl.NumberFormat`, or a function. In the middle its `place` is `axis`. */
  format?: ChartFormat
  /** Show the sum in the middle, where there is room. Without a tooltip it is the slice that is pointed at. @default true */
  center?: boolean
  /** Name of the sum. @default 'Total' */
  totalLabel?: string
  /** Names of the slices. Pressing one hides it. At the `end` they are in rows, and go below when it is narrow. @default 'end' */
  legend?: boolean | 'end' | 'top' | 'bottom'
  /** What is behind the names. @default 'share' */
  legendValue?: 'share' | 'value' | 'both' | false
  /** Show the value while pointing at a slice. @default true */
  tooltip?: boolean
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without values. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DonutChartSlots
}

/** Named parts of a radar chart that accept extra classes through the `ui` prop. */
export interface RadarChartSlots extends ChartLegendSlots, ChartTooltipSlots {
  root?: string
  /** The space the radar is centred in, whose size it takes. */
  frame?: string
  /** The box with the radar. It is the focus ring and fades while loading. */
  plot?: string
  /** The drawings, over all of the box: the web, and the series. */
  canvas?: string
  /** The rings and the spokes of the web. */
  grid?: string
  /** The line from the middle to the name that is pointed at. */
  cursor?: string
  /** The layer with the series. */
  marks?: string
  /** The outline of a series. */
  line?: string
  /** A point of a series, with `points`, or at the name that is pointed at. */
  dot?: string
  /** What shows without values: a made-up web with `emptyText` over it. */
  empty?: string
  /** The made-up web. */
  ghost?: string
  emptyLabel?: string
  /** The values along a spoke. */
  yAxis?: string
  /** The names around the web. */
  xAxis?: string
}

export interface RadarChartProps extends Pick<ChartProps, 'data' | 'label' | 'format' | 'xFormat' | 'min' | 'max' | 'tooltip' | 'loading' | 'emptyText' | 'disableAnimation' | 'class'> {
  /** Field with the name of a row. Each row is a direction, so there should be three at least. */
  x: string
  /** Fields with the values, or objects with a `key` and more. All are measured the same way. */
  series: string | (string | ChartSeries)[]
  /** Of all of it, with the names and the legend: a number or any CSS length, also `100%`. @default 280 */
  height?: number | string
  /** About how many lines there are around the middle. @default 5 */
  ticks?: number
  /** The lines behind: from name to name, or round. @default 'polygon' */
  grid?: 'polygon' | 'circle' | false
  /** Show the values of the lines. */
  yAxis?: boolean
  /** How thick the lines are, in pixels. A series can have its own `width`. @default 2 */
  lineWidth?: number
  /** Show a dot at every value. */
  points?: boolean
  /** A line to the row that is pointed at. @default true */
  cursor?: boolean
  /** Names of the series. Pressing one hides it. @default shown for more than one series */
  legend?: ChartLegend
  /** Extra classes per part. */
  ui?: RadarChartSlots
}

/** What the engine behind the three is given. */
export type ChartSettings = ChartProps & Partial<Omit<LineChartProps, keyof ChartProps | 'cursor'> & Omit<AreaChartProps, keyof LineChartProps> & Omit<BarChartProps, keyof ChartProps>>

/** Named parts of a heatmap that accept extra classes through the `ui` prop. */
export interface HeatmapChartSlots extends ChartTooltipSlots {
  root?: string
  /** The names of the rows, the tiles and the names of the columns, in one grid. */
  body?: string
  /** The tiles together. It is the focus ring and fades while loading. */
  plot?: string
  tile?: string
  /** A name of a column, below. */
  xAxis?: string
  /** A name of a row, at the side. */
  yAxis?: string
  /** What shows without values, with `emptyText`. */
  empty?: string
  emptyLabel?: string
  /** The scale below the tiles. */
  legend?: string
  /** The least and the most, at its ends. */
  legendLow?: string
  legendHigh?: string
  /** A tile of the scale. */
  legendTile?: string
}

/** A tile with where it is, as `@select` and the tooltip receive it. */
export interface HeatmapPoint {
  /** Of the tile, row by row from the top start. */
  index: number
  x: string | number | Date
  y: string | number | Date
  value: number | null
  /** The first row of `data` in it. */
  row?: ChartRow
}

export interface HeatmapChartProps {
  /** Rows of data, each with a column, a row and a value. Rows with the same two add up. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field with the column, such as the hour. */
  x: string
  /** Field with the row, such as the day of the week. */
  y: string
  /** Field with the value. @default 'value' */
  value?: string
  /** What the value is, in the tooltip and for screen readers, such as `Requests`. @default value */
  name?: string
  /** Every column in order, also those without data, such as all hours. In the order they are first seen when not set. */
  xValues?: (string | number | Date)[]
  /** Every row in order, also those without data. */
  yValues?: (string | number | Date)[]
  /** How a column is written. */
  xFormat?: (value: any, place: 'axis' | 'tooltip') => string
  /** How a row is written. */
  yFormat?: (value: any, place: 'axis' | 'tooltip') => string
  /** How values are written: options for `Intl.NumberFormat`, or a function. */
  format?: ChartFormat
  /** Of the tiles, from faint to full. @default 'primary' */
  color?: LabelColor
  /** A value in the middle, such as no change. Above it is `color`, below it `colorBelow`, and it is grey. */
  center?: number
  /** Of the tiles below `center`. @default 'error' */
  colorBelow?: LabelColor
  /** Where the colours begin. The smallest value, or 0 when none is below it. */
  min?: number
  /** Where the colours end. The largest value. */
  max?: number
  /** Colours in this many steps, in place of a smooth scale: easier to tell apart. */
  steps?: number
  /** Of a row: a number or any CSS length. Square tiles when not set. */
  cellHeight?: number | string
  /** The value in each tile, for a few large ones. */
  showValues?: boolean
  /** Show the names of the columns. @default true */
  xAxis?: boolean
  /** Show the names of the rows. @default true */
  yAxis?: boolean
  /** Most names below: with more columns, every few has one. Rows are all named; `yFormat` can leave some out. @default 12 */
  ticks?: number
  /** The scale from low to high below. @default true */
  legend?: boolean
  /** Show the value while pointing at a tile. @default true */
  tooltip?: boolean
  /** Name for screen readers, such as `Requests by hour and day`. */
  label?: string
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without values. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: HeatmapChartSlots
}

/** Named parts of a contribution graph that accept extra classes through the `ui` prop. */
export interface ContributionGraphSlots extends ChartTooltipSlots {
  root?: string
  /** Around the `summary` slot, above the weeks. */
  summary?: string
  /** The names of the months and days and the tiles, in one grid. */
  body?: string
  /** The tiles together. It is the focus ring and fades while loading. */
  plot?: string
  /** A day. */
  tile?: string
  /** The name of a month, above. */
  xAxis?: string
  /** The name of a day of the week, at the side. */
  yAxis?: string
  /** What shows without days, with `emptyText`. */
  empty?: string
  emptyLabel?: string
  /** The levels below the tiles. */
  legend?: string
  /** `lessLabel` and `moreLabel`, at its ends. */
  legendLow?: string
  legendHigh?: string
  /** A tile of the levels. */
  legendTile?: string
}

export interface ContributionGraphProps {
  /** Rows with a day and a value, such as commits. Rows on the same day add up, so events can be given as they are. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field with the day: text such as `2026-12-07`, also with a time, or a `Date`, by its UTC day. @default 'date' */
  x?: string
  /** Field with the value. @default 'count' */
  value?: string
  /** What the value is, in the tooltip and for screen readers. @default 'Contributions' */
  name?: string
  /** The first day shown, such as `2026-01-01`. A year before `to` when not set. */
  from?: string
  /** The last day shown. The last day of the data when not set, so the server and the browser show the same days. */
  to?: string
  /** The day a week begins with, 0 is Sunday. The language's when not set. */
  firstDay?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** Colours above none. Each is used for about as many days. @default 4 */
  levels?: number
  /** The least value of each colour above none, such as `[1, 5, 10, 20]`, in place of `levels`. */
  thresholds?: number[]
  /** Of the tiles. @default 'success' */
  color?: LabelColor
  /** Largest side of a tile: a number or any CSS length. Down to 0.5rem when the weeks do not fit, and then they scroll, the latest in view. @default '0.75rem' */
  cellSize?: number | string
  /** How values are written: options for `Intl.NumberFormat`, or a function. */
  format?: ChartFormat
  /** Show the names of the months. @default true */
  months?: boolean
  /** Show the names of every other day of the week. @default true */
  weekdays?: boolean
  /** The levels from none to the most, below. @default true */
  legend?: boolean
  /** @default 'Less' */
  lessLabel?: string
  /** @default 'More' */
  moreLabel?: string
  /** Show the value while pointing at a day. @default true */
  tooltip?: boolean
  /** Name for screen readers, such as `Commits in the last year`. */
  label?: string
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without days. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ContributionGraphSlots
}

/** Named parts of a geo chart that accept extra classes through the `ui` prop. */
export interface GeoChartSlots extends ChartTooltipSlots {
  root?: string
  /** The box of the map, which is the focus ring and fades while loading. */
  plot?: string
  /** The map's drawing. */
  map?: string
  /** A place: a country, a state. */
  region?: string
  /** The outline of a place that is pointed at or marked. */
  regionMark?: string
  /** A ring in the card's colour under that outline, so it is seen on the darkest place too. */
  regionHalo?: string
  /** What shows without places or values, with `emptyText`. */
  empty?: string
  emptyLabel?: string
  /** The key below the map. */
  legend?: string
  /** The key for places without a value: its colour, with `noDataText` below. */
  legendMissing?: string
  missingSwatch?: string
  /** A smooth key (`legend: 'gradient'`): the ramp, with the least and the most below. */
  legendScale?: string
  ramp?: string
  /** Where the place that is pointed at is on the ramp. */
  rampMark?: string
  rampLabels?: string
  /** A key in steps: their colours, with the values between them below. */
  legendSteps?: string
  /** The colour of a step. */
  legendTile?: string
  stepLabels?: string
  stepLabel?: string
}

/** A place with its value, as `@select` receives it. */
export interface GeoChartPoint {
  /** As in the feature, such as `DE`. */
  key: GeoKey
  name: string
  value: number | null
  /** The first row of `data` for it. */
  row?: ChartRow
}

export interface GeoChartProps {
  /** Places as a GeoJSON `FeatureCollection`: `world` from `@badelellc/ui/geo`, or the app's own, such as the states of one country. */
  geo?: GeoFeatureCollection | null
  /** Rows of data, each with a place and a value. Rows of the same place add up. Can be missing while they are on their way. */
  data: ChartRow[] | null | undefined
  /** Field of a row with the place, such as `country`. Compared with `featureKey` as text without case. @default 'id' */
  dataKey?: string
  /** Field with the value. @default 'value' */
  value?: string
  /** What a row is joined on: a property of a feature, `id` for the feature's own, or a function. The world map has `id` (alpha-2), `iso_a2`, `iso_a3` and `iso_n3`. @default 'id' */
  featureKey?: GeoFeatureField
  /** The name of a place: a property of a feature, or a function. @default 'name' */
  featureName?: GeoFeatureField
  /** What the value is, in the tooltip and for screen readers, such as `Visitors`. @default value */
  name?: string
  /** How values are written: options for `Intl.NumberFormat`, or a function. The legend writes them short. */
  format?: ChartFormat
  /** How the earth is laid flat, or a projection of d3-geo, which is fitted to the box. `auto` is Equal Earth for the world and an equal-area view from above for a part of it. @default 'auto' */
  projection?: GeoProjectionName | GeoProjectionLike
  /** From faint to full. @default 'primary' */
  color?: LabelColor
  /** How values become colour. `log` and `quantile` for when one place has most of it and the others would be pale. @default 'linear' */
  scale?: GeoScale
  /** Colours in this many steps, in place of a smooth scale: easier to find in the legend. `quantile` always has steps, 5 when not set. */
  steps?: number
  /** Where the colours begin. The smallest value, or 0 when none is below it. */
  min?: number
  /** Where the colours end. The largest value. */
  max?: number
  /** Places to mark, such as the one chosen in a list. */
  selected?: GeoKey | GeoKey[] | null
  /** The scale below. `true` is steps with `steps` or `quantile`, and a gradient without. @default true */
  legend?: boolean | 'gradient' | 'steps'
  /** Show the value while pointing at a place. @default true */
  tooltip?: boolean
  /** Of the map: a number or any CSS length. As high as its shape at the full width when not set. */
  height?: number | string
  /** Name for screen readers, such as `Visitors by country`. */
  label?: string
  /** New values are on their way. What is there stays. */
  loading?: boolean
  /** Shown without values. @default 'No data' */
  emptyText?: string
  /** For a place without a value, in the legend and the tooltip. @default 'No data' */
  noDataText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: GeoChartSlots
}
