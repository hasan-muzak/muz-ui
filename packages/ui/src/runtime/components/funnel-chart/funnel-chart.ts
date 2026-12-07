import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor, ChartFormat, ChartTooltipSlots } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type FunnelChartSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** `horizontal`: the steps side by side, as columns. `vertical`: below each other, narrowing. */
export type FunnelChartOrientation = 'horizontal' | 'vertical'
/**
 * What a step says beside its name: `value` how many, `share` of the first step, `conversion`
 * how many of the step before went on (`58%`), `drop` how many did not (`−42%`).
 */
export type FunnelChartLabel = 'value' | 'share' | 'conversion' | 'drop'

/** One step of the funnel. */
export interface FunnelChartStep {
  /** What happened, such as `Signed up`. */
  label: string
  /** How many got this far. Below nothing counts as nothing. */
  value: number
  /** Tells steps apart, for Vue, `v-model:active` and `@select`. @default label */
  key?: string | number
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour, in place of `color`. */
  color?: ChartColor
  /** Extra classes for its parts, after those of the funnel's `ui`. */
  ui?: FunnelChartStepSlots
}

/** Named parts that accept extra classes through the `ui` prop. */
export type FunnelChartSlots = {
  root?: string
  /** What holds the steps, and has the focus. */
  plot?: string
  /** The step: its name, its numbers and its bar. */
  step?: string
  /** Its name. */
  label?: string
  /** Its numbers together: `value` and `share`. */
  figures?: string
  /** How many, written with `format`. */
  value?: string
  /** Of the first step. */
  share?: string
  /** From the step before: `conversion` or `drop`. */
  conversion?: string
  /** Where its bar stands: as high as the first step, or as wide. */
  track?: string
  /** What the step before had: the part that dropped out shows behind the bar. */
  dropped?: string
  /** How many are left. */
  bar?: string
  /** A step that is not there, while it loads or without steps. */
  ghost?: string
  /** A made-up bar in a step that is not there. */
  ghostBar?: string
  /** The made-up steps with `emptyText` over them. */
  empty?: string
  /** What holds the text over them, in the middle. */
  emptyLabel?: string
  /** The text over them. */
  emptyText?: string
  /** A name or a bar while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & ChartTooltipSlots & PrefixedSlots<'skeleton', SkeletonSlots>

/** Named parts of one step, which a step can add classes to through its own `ui`. */
export type FunnelChartStepSlots = Pick<FunnelChartSlots, 'step' | 'label' | 'figures' | 'value' | 'share' | 'conversion' | 'track' | 'dropped' | 'bar'>

/** What `@select` gives: the step that was clicked, or chosen with Enter. */
export interface FunnelChartSelection {
  step: FunnelChartStep
  index: number
}

export interface FunnelChartProps {
  /** The steps, in their order. Can be missing while they are on their way. */
  steps?: FunnelChartStep[] | null
  /** Name for screen readers, such as `Signups this week`. */
  label?: string
  /** Steps side by side as columns, or below each other as narrowing bars. @default 'horizontal' */
  orientation?: FunnelChartOrientation
  /** What a step says, in this order, or `false` for its name only. @default ['value', 'share', 'drop'] */
  labels?: FunnelChartLabel[] | false
  /** How values are written: options for `Intl.NumberFormat`, or a function. The tooltip asks for `'tooltip'`, the steps for `'axis'`. */
  format?: ChartFormat
  /** Of every bar, unless a step has its own. A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. @default 1 */
  color?: ChartColor
  /** Of the bars of `horizontal` steps: a number or any CSS length. @default 192 */
  height?: number | string
  /** Corners of the bars, from the theme's shape scale. Always square in `sharp` mode. @default 'xs' */
  radius?: Radius
  /** Text and space. Takes the card's when it is in one. @default 'md' */
  size?: FunnelChartSize
  /** Show a tooltip at the step that is pointed at. @default true */
  tooltip?: boolean
  /** The tooltip's line with the share of the step before. @default 'From previous' */
  conversionLabel?: string
  /** Steps are on their way. Without steps there are skeletons. */
  loading?: boolean
  /** Steps that stand in while it loads, and behind `emptyText` without any. @default 4 */
  placeholderSteps?: number
  /** Shown without steps, or when the first is nothing. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FunnelChartSlots
}
