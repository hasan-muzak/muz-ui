import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { ChartColor, ChartFormat, ChartTooltipSlots } from '../chart/chart'

export type TreemapSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** A box of the treemap, or a group of boxes with `children`. */
export interface TreemapItem {
  /** Its name, such as `src/runtime`. */
  label: string
  /** How large it is. A group without one is what its children add up to. Below nothing counts as nothing. */
  value?: number
  /** Tells items apart, for Vue, `v-model:active` and `@select`. @default label */
  key?: string | number
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. The children of a group take its colour. */
  color?: ChartColor
  /** The items in a group, drawn inside it below its name. Theirs add up when they have children too. */
  children?: TreemapItem[]
}

/** Named parts that accept extra classes through the `ui` prop. */
export type TreemapSlots = {
  root?: string
  /** What holds the boxes, and has the focus. */
  plot?: string
  /** A group: its name above, its boxes below. */
  group?: string
  /** The line with the name of a group and its value. */
  groupHeader?: string
  /** The name of a group. */
  groupLabel?: string
  /** What a group adds up to. */
  groupValue?: string
  /** Where the boxes of a group are. */
  groupBody?: string
  /** Where a box is: it keeps the gap around it. */
  tile?: string
  /** The box, in the colour of its item. */
  tileBox?: string
  /** The name in a box. Left out of boxes too small for it. */
  tileLabel?: string
  /** The value in a box. */
  tileValue?: string
  /** A made-up box, while it loads or without items. */
  ghost?: string
  /** The made-up boxes with `emptyText` over them. */
  empty?: string
  /** What holds the text over them, in the middle. */
  emptyLabel?: string
  /** The text over them. */
  emptyText?: string
} & ChartTooltipSlots

/** What `@select` gives: the item that was clicked, or chosen with Enter, and its group. */
export interface TreemapSelection {
  item: TreemapItem
  group?: TreemapItem
}

export interface TreemapProps {
  /** The items, or groups of them. Can be missing while they are on their way. */
  data?: TreemapItem[] | null
  /** Name for screen readers, such as `Bundle size`. */
  label?: string
  /** How values are written: options for `Intl.NumberFormat`, or a function. The tooltip asks for `'tooltip'`, the boxes for `'axis'`. */
  format?: ChartFormat
  /** Of it all: a number or any CSS length. @default 320 */
  height?: number | string
  /** Corners of the boxes, from the theme's shape scale. Always square in `sharp` mode. @default 'xs' */
  radius?: Radius
  /** Text and space. Takes the card's when it is in one. @default 'md' */
  size?: TreemapSize
  /** Write the value below the name in each box with room. @default true */
  showValues?: boolean
  /** Show a tooltip at the box that is pointed at. @default true */
  tooltip?: boolean
  /** Items are on their way. Without items there are made-up boxes. */
  loading?: boolean
  /** Shown without items, or when they are all nothing. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TreemapSlots
}
