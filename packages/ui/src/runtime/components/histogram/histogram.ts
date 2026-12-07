import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSize, ButtonSlots } from '../button/button'
import type { ChartFormat, ChartLegendSlots, ChartRow, ChartSeries, ChartTooltipItem, ChartTooltipSlots } from '../chart/chart'

/** A `Date`, a timestamp in milliseconds, or text such as `2026-12-05T14:42:00Z`. Text without a zone is what the clocks showed. */
export type HistogramTime = string | number | Date
export type HistogramRange = [from: HistogramTime, to: HistogramTime]

export interface HistogramSeries extends Omit<ChartSeries, 'dashed' | 'width' | 'value'> {
  /** A light fill with a line around it, for what is always there. What matters stands out from it. */
  tonal?: boolean
}

/** A bar: the time it is for, and what happened in it. */
export interface HistogramBar {
  from: HistogramTime
  to: HistogramTime
  /** By the `key` of a series. */
  values: Record<string, number>
  total: number
}
export interface HistogramTooltipScope extends HistogramBar {
  title: string
  items: ChartTooltipItem[]
}

/** The parts of the buttons of a histogram, in it and in `MHistogramControls`. */
export type HistogramControlsSlots = {
  /** The buttons together. */
  controls?: string
  /** The button that follows the present, with `live`. */
  live?: string
  /** The dot in it, which pulses while it follows. */
  pulse?: string
} & PrefixedSlots<'live', ButtonSlots> & PrefixedSlots<'zoomOut', ButtonSlots> & PrefixedSlots<'zoomIn', ButtonSlots>

/** Named parts that accept extra classes through the `ui` prop. */
export type HistogramSlots = {
  root?: string
  /** Above the bars: the legend and the buttons. */
  header?: string
  /** The buttons, with the `controls` slot. Those of `controls` are `controls…` (`controlsZoomIn`). */
  controls?: string
  live?: string
  pulse?: string
  /** The arrows at the sides, the bars and the times between them. */
  body?: string
  /** An arrow at a side. Its parts are `pan…` (`panIcon`). */
  pan?: string
  /** The values at the side, with `yAxis`. */
  yAxis?: string
  axisTick?: string
  /** The bars and the times below them. */
  main?: string
  /** Where the bars are. It is the focus ring, and dragging over it chooses a range. */
  plot?: string
  /** A line behind the bars, at a value. */
  grid?: string
  /** What cuts off the bars that slide past the sides. */
  clip?: string
  /** The bars together, which slide. It fades while loading. */
  track?: string
  /** A bar: one time. */
  bar?: string
  /** A series' part of a bar. */
  segment?: string
  /** The line at the bar that is pointed at. */
  cursor?: string
  /** The made-up bars while loading without values. */
  ghost?: string
  /** What shows without values, with `emptyText`. */
  empty?: string
  /** The range that is being chosen by dragging. */
  brush?: string
  /** The band with the times below the bars. */
  strip?: string
  /** What is left out of a range that is being changed, on the band. */
  rest?: string
  /** The times on the band together, which slide with the bars. */
  ticks?: string
  /** A time on the band: its line, and its text. */
  tick?: string
  tickLabel?: string
  /** What is seen somewhere else, from `viewing`, and the eye on it. */
  marker?: string
  markerFlag?: string
  /** A handle at an end of the range, and its line, its knob and its time. */
  handle?: string
  handleLine?: string
  handleKnob?: string
  handleLabel?: string
  /** What changes the height, with `resizable`, and its bar. */
  grip?: string
  gripBar?: string
} & ChartLegendSlots & ChartTooltipSlots & PrefixedSlots<'pan', ButtonSlots> & PrefixedSlots<'controls', Omit<HistogramControlsSlots, 'controls'>>

export interface HistogramProps {
  /** Counts with a time, in any steps, or single events. What is in the same bar is added up. Can be missing while it is on its way. */
  data: ChartRow[] | null | undefined
  /** Field with the time of a row. @default 'time' */
  x?: string
  /** Fields with the counts, or objects with a `key` and more. The first one is at the bottom. Without any, each row is one event. */
  series?: string | (string | HistogramSeries)[]
  /** For single events: the field that says which series it belongs to, such as `severity`. */
  by?: string
  /** Name for screen readers, such as `Logs over time`. */
  label?: string
  /** About how many bars there are, at most a third more. Their time is a round one, such as 30 seconds. @default 60 */
  bars?: number
  /** Time of a bar in milliseconds, when it should not depend on the range. */
  interval?: number
  /** Nothing before it can be reached, such as the oldest log that is kept. */
  min?: HistogramTime
  /** Nothing after it can be reached. */
  max?: HistogramTime
  /** Shortest range there is, in milliseconds. @default 10000 */
  minSpan?: number
  /** What is seen of it somewhere else, such as the rows in view of a list: a time, or the first and the last. */
  viewing?: HistogramTime | HistogramRange | null
  /** Time zone for `Date`s, timestamps and text with a zone. Not the visitor's, which the server does not know. @default 'UTC' */
  timeZone?: string
  /** Hours from 1 to 12 or from 0 to 23. The language decides when not set. */
  hour12?: boolean
  /** How counts are written: options for `Intl.NumberFormat`, or a function. */
  format?: ChartFormat
  /** Accent family of the range and its handles, and of a series that is alone. @default 'primary' */
  color?: AccentFamily
  /** Show the counts beside the bars. @default true */
  yAxis?: boolean
  /** Fill the band of the time axis below the bars. Its line stays. @default true */
  axisFill?: boolean
  /** Names of the series and how often they are there. Pressing one hides it. @default shown for more than one series */
  legend?: boolean
  /** Show the buttons above the bars. Turn them off to have them in the header of a card, with `MHistogramControls`. @default true */
  controls?: boolean
  /** Show the counts while pointing at a bar. @default true */
  tooltip?: boolean
  /** The range can not be changed here. */
  readonly?: boolean
  /** Its lower edge can be dragged. */
  resizable?: boolean
  /** New counts are on their way. What is there stays. */
  loading?: boolean
  /** Shown without events. @default 'No events' */
  emptyText?: string
  /** What the events are called without `series`. @default 'Events' */
  countLabel?: string
  /** @default 'Total' */
  totalLabel?: string
  /** @default 'Live' */
  liveLabel?: string
  /** @default 'Zoom in' */
  zoomInLabel?: string
  /** @default 'Zoom out' */
  zoomOutLabel?: string
  /** @default 'Earlier' */
  backLabel?: string
  /** @default 'Later' */
  forwardLabel?: string
  /** @default 'Start' */
  startLabel?: string
  /** @default 'End' */
  endLabel?: string
  /** @default 'In view' */
  viewingLabel?: string
  /** @default 'Height' */
  resizeLabel?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: HistogramSlots
}

/** What a template ref of a histogram has. */
export interface HistogramApi {
  zoomIn: () => void
  zoomOut: () => void
  /** Half of the range earlier. */
  back: () => void
  forward: () => void
  toggleLive: () => void
  /** What is possible now. */
  can: { zoomIn: boolean, zoomOut: boolean, back: boolean, forward: boolean }
  live: boolean | undefined
  labels: { live: string, zoomIn: string, zoomOut: string, color: AccentFamily }
}

export interface HistogramControlsProps {
  /** Template ref of the histogram they belong to. */
  for: HistogramApi | null | undefined
  /** Size of the buttons. @default 'xs' */
  size?: ButtonSize
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: HistogramControlsSlots
}
