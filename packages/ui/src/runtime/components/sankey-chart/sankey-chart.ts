import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor, ChartFormat, ChartTooltipSlots } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type SankeyChartSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** The colour of a link: that of the node it leaves, the one it reaches, or a quiet grey. */
export type SankeyChartLinkColor = 'source' | 'target' | 'neutral'

/** A node, for its name and colour. Nodes that only the links name need none. */
export interface SankeyChartNode {
  /** What the links call it. */
  key: string | number
  /** Its name. The key when not set. */
  label?: string
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. The charts' in turn when not set. */
  color?: ChartColor
}

/** What flows from one node to another. */
export interface SankeyChartLink {
  /** The key of the node it leaves. */
  source: string | number
  /** The key of the node it reaches. */
  target: string | number
  /** How much. Nothing and less are left out. */
  value: number
}

/** Named parts that accept extra classes through the `ui` prop. */
export type SankeyChartSlots = {
  root?: string
  /** What holds the drawing and the names, and has the focus. */
  plot?: string
  /** The drawing of the nodes and links. */
  svg?: string
  /** A band from one node to another. */
  link?: string
  /** A bar for a node. */
  node?: string
  /** The name and value beside a node. */
  label?: string
  /** The name. */
  labelName?: string
  /** The value. */
  labelValue?: string
  /** What stands in while it loads: columns of made-up nodes with faint flows between them. */
  loading?: string
  /** The faint flows behind the made-up nodes. */
  loadingFlows?: string
  /** One of them. */
  loadingFlow?: string
  /** A column of made-up nodes. */
  loadingColumn?: string
  /** A made-up node: a tile and two lines. */
  loadingNode?: string
  /** Its tile. */
  loadingTile?: string
  /** Its two lines together. */
  loadingLines?: string
  /** One of the lines. */
  loadingLine?: string
  /** What shows without links: a drawing of a flow and the text beside it. */
  empty?: string
  /** Where the drawing is. */
  emptyArt?: string
  /** The drawing. */
  emptyDrawing?: string
  /** Where the drawn flow begins, in the primary colour. */
  emptySource?: string
  /** A drawn ribbon, which turns over halfway. */
  emptyRibbon?: string
  /** The face it shows after it turns. */
  emptyRibbonBack?: string
  /** A drawn node it reaches. */
  emptyNode?: string
  /** What holds the text. */
  emptyLabel?: string
  /** The title, `emptyText`. */
  emptyText?: string
  /** The line below it, `emptyDescription`. */
  emptyDescription?: string
  /** A tile or a line while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & ChartTooltipSlots & PrefixedSlots<'skeleton', SkeletonSlots>

/** What `@select` gives: the node or the link that was clicked, or chosen with Enter. */
export type SankeyChartSelection
  = | { node: SankeyChartNode, link?: undefined }
    | { link: SankeyChartLink, node?: undefined }

export interface SankeyChartProps {
  /** What flows between the nodes. Can be missing while they are on their way. */
  links?: SankeyChartLink[] | null
  /** Names and colours of the nodes, and the order to colour them in. Those the links name and these leave out are added. */
  nodes?: SankeyChartNode[]
  /** Name for screen readers, such as `Where visitors go`. */
  label?: string
  /** How values are written: options for `Intl.NumberFormat`, or a function. The tooltip asks for `'tooltip'`, the names for `'axis'`. */
  format?: ChartFormat
  /** The colour of the links. @default 'source' */
  linkColor?: SankeyChartLinkColor
  /** Write the value beside each node's name. @default true */
  showValues?: boolean
  /** Of the drawing: a number or any CSS length. @default 320 */
  height?: number | string
  /** How wide a node is, in pixels. @default 12 */
  nodeWidth?: number
  /** Space between the nodes of a column, in pixels. @default 12 */
  nodeGap?: number
  /** Text and space. Takes the card's when it is in one. @default 'md' */
  size?: SankeyChartSize
  /** Show a tooltip at the node or link that is pointed at. @default true */
  tooltip?: boolean
  /** The tooltip's word between two nodes, and what a screen reader says. @default 'to' */
  toLabel?: string
  /** Links are on their way. Without links, made-up nodes stand in. */
  loading?: boolean
  /** The title shown without links. @default 'No flows yet' */
  emptyText?: string
  /** The line below it. @default 'When something moves from one step to the next, its path will appear here.' */
  emptyDescription?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SankeyChartSlots
}
