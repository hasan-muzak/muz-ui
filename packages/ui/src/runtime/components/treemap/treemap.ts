import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor, ChartFormat, ChartTooltipSlots } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'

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
  /** What stands in while it loads: made-up boxes. */
  loading?: string
  /** A made-up box: where it is, with the gap around it. */
  loadingBox?: string
  /** Its fill. */
  loadingTile?: string
  /** Its two made-up lines, at its top. */
  loadingLines?: string
  /** One of them. */
  loadingLine?: string
  /** What shows without items: a drawing of boxes and the text beside it. */
  empty?: string
  /** Where the drawing is. */
  emptyArt?: string
  /** The drawing. */
  emptyDrawing?: string
  /** The largest box drawn, in the primary colour. */
  emptyAccent?: string
  /** One of the other boxes drawn. */
  emptyBox?: string
  /** A made-up line of text in a drawn box. */
  emptyLine?: string
  /** What holds the text. */
  emptyLabel?: string
  /** The title, `emptyText`. */
  emptyText?: string
  /** The line below it, `emptyDescription`. */
  emptyDescription?: string
  /** A box or a line while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & ChartTooltipSlots & PrefixedSlots<'skeleton', SkeletonSlots>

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
  /** Items are on their way. Without items, made-up boxes stand in. */
  loading?: boolean
  /** The title shown without items, or when they are all nothing. @default 'Nothing to show yet' */
  emptyText?: string
  /** The line below it. @default 'Once there is something to measure, each part will be a box as large as its share.' */
  emptyDescription?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TreemapSlots
}
