import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor, ChartFormat } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TooltipSlots } from '../tooltip/tooltip'

export type CategoryBarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type CategoryBarLegendValue = 'value' | 'share' | 'both' | 'none'

/** Named parts of one part of the bar, which an item can add classes to through its own `ui`. */
export interface CategoryBarItemSlots {
  /** Its piece of the bar. */
  part?: string
  /** Its entry in the legend. */
  legendItem?: string
  /** Its colour in the legend. */
  swatch?: string
  legendName?: string
  legendValue?: string
  legendShare?: string
}

/** One part of the whole. */
export interface CategoryBarItem {
  /** What it is, such as `Photos`. */
  label: string
  /** How much of the whole it is. Below nothing counts as nothing. */
  value: number
  /** Tells parts apart, for Vue and `v-model:active`. @default label */
  key?: string | number
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. The charts' colours in order without it. */
  color?: ChartColor
  /** Extra classes for its parts, after those of the bar's `ui`. */
  ui?: CategoryBarItemSlots
}

/** A pointer at a value, such as the limit of a plan or today's score. */
export interface CategoryBarMarker {
  /** Where it points, on the scale of the values. */
  value: number
  /** Said in its tooltip, before the value. */
  label?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export type CategoryBarSlots = {
  root?: string
  /** The row above the bar the marker stands in. */
  markerTrack?: string
  /** The marker: where it is, and the focus ring. */
  marker?: string
  /** The pointer it draws. */
  markerIcon?: string
  /** The bar: its height and its ends. The parts are in it. */
  bar?: string
  /** A part of the whole. */
  part?: string
  /** What `max` has more than the parts: the rest of the bar. Also the whole bar without values. */
  rest?: string
  /** The row of values below the bar. */
  ticks?: string
  tick?: string
  /** The names below the bar. */
  legend?: string
  /** The list item with one name. */
  legendItem?: string
  /** Its colour. */
  swatch?: string
  legendName?: string
  legendValue?: string
  legendShare?: string
  /** What is in the tooltip of a part: its colour, name, value and share in a row. */
  tip?: string
  tipSwatch?: string
  tipLabel?: string
  tipValue?: string
  tipShare?: string
  /** Below the bar without values. */
  emptyText?: string
  /** The bar while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & PrefixedSlots<'skeleton', SkeletonSlots>
& PrefixedSlots<'tooltip', TooltipSlots>
& PrefixedSlots<'markerTooltip', TooltipSlots>

export interface CategoryBarProps {
  /** The parts of the whole, in the order they are drawn. */
  items?: CategoryBarItem[] | null
  /** The whole. When it is more than the parts the rest of the bar is empty, such as the free space of a disk. Never less than their sum. @default the sum of the values */
  max?: number
  /** With `max`: the name of the rest, which makes it a part with a tooltip and an entry in the legend, such as `Free`. */
  restLabel?: string
  /** A pointer above the bar at a value, with a tooltip. */
  marker?: CategoryBarMarker
  /** The names below the bar. */
  legend?: boolean
  /** What the legend says after a name. @default 'share' */
  legendValue?: CategoryBarLegendValue
  /** Values below the bar: `true` at the start, at the end of every part and at the end; or at the values given. */
  ticks?: boolean | number[]
  /** How values are written: options for `Intl.NumberFormat`, or a function. Ticks ask with `'axis'`, the tooltip and the legend with `'tooltip'`. */
  format?: ChartFormat
  /** Read by screen readers as the name of the bar, such as `Storage`. */
  label?: string
  /** Height of the bar and size of the text. Takes the card's when it is in one. @default 'md' */
  size?: CategoryBarSize
  /** Corners of the ends of the bar. @default 'full' */
  radius?: Radius
  /** Values are on their way. Without values a skeleton stands in for the bar. */
  loading?: boolean
  /** Below the empty bar without values. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CategoryBarSlots
}
