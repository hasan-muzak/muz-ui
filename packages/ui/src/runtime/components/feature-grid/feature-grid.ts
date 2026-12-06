import type { LandingBlockProps, LandingLink } from '../../internal/landing'

/**
 * `grid` cells of the same size, `bento` cells that span columns and rows, `rows` one feature
 * per row with its media beside it, every other row the other way round, `list` small rows
 * with an icon.
 */
export type FeatureGridLayout = 'grid' | 'bento' | 'rows' | 'list'

/** One feature. */
export interface FeatureItem {
  title: string
  description?: string
  /** Material Symbols icon before the title. */
  icon?: string
  /** A small word above the title: "New", "Beta", a category. A pill in `soft`. */
  label?: string
  /** A picture below the text, or beside it in `rows`. The `media` slot takes anything else. */
  image?: string
  /** Text of the picture. Empty when it only decorates. */
  imageAlt?: string
  /** A link after the text: "Learn more". */
  link?: LandingLink
  /** Columns it spans in `bento`, never more than there are. */
  colSpan?: 1 | 2 | 3 | 4
  /** Rows it spans in `bento`. */
  rowSpan?: 1 | 2 | 3
  /** Stands out: a dark cell, or a light one in the dark band of `contrast`. */
  featured?: boolean
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface FeatureGridSlots {
  root?: string
  header?: string
  title?: string
  description?: string
  grid?: string
  item?: string
  /** The text of a cell: icon, label, title, description, link. */
  body?: string
  icon?: string
  label?: string
  itemTitle?: string
  itemDescription?: string
  link?: string
  media?: string
}

export interface FeatureGridProps extends LandingBlockProps {
  items: FeatureItem[]
  /** @default 'grid' */
  layout?: FeatureGridLayout
  /** Columns on a wide container (not in `rows`). @default 3 */
  columns?: 2 | 3 | 4
  /** The title runs into the description, in its colour, as one paragraph. */
  inline?: boolean
  /** Centre the heading and the text of each cell (`grid` only). */
  centered?: boolean
  /** Level of the titles of the features. One below `level` when not set. */
  itemLevel?: 2 | 3 | 4 | 5 | 6
  /** Marks where the lines between cells cross (`lined` and `contrast`), measured after mounting. @default true */
  marks?: boolean
  /** A line around the grid, for a block that is not inside a frame (`lined` and `contrast`). */
  bordered?: boolean
  /** Extra classes per part. */
  ui?: FeatureGridSlots
}
