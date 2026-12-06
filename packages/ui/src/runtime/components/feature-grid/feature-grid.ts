import type { LandingBlockProps, LandingLink } from '../../internal/landing'

/**
 * `grid` cells of the same size, `bento` cells that span columns and rows, `rows` one feature
 * per row with its media beside it, every other row the other way round, `list` small rows
 * with an icon, `showcase` the features as a list of tabs beside one large panel that shows the
 * media of the open one.
 */
export type FeatureGridLayout = 'grid' | 'bento' | 'rows' | 'list' | 'showcase'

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
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6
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
  /** The description and link under the media, with `mediaPlacement="between"`. */
  foot?: string
  /** `showcase`: the two columns. */
  showcase?: string
  /** `showcase`: the list of tabs. */
  tabs?: string
  /** `showcase`: one feature in the list, its tab and its text. */
  tab?: string
  /** `showcase`: the button of a feature. */
  tabTrigger?: string
  /** `showcase`: the text of the open feature. */
  tabBody?: string
  /** `showcase`: the panel with the media of the open feature. */
  panel?: string
}

export interface FeatureGridProps extends LandingBlockProps {
  items: FeatureItem[]
  /** @default 'grid' */
  layout?: FeatureGridLayout
  /**
   * Columns on a wide container (not in `rows` and `showcase`). Five and six are for a `bento`
   * whose rows divide differently: two cells of three above three cells of two.
   * @default 3
   */
  columns?: 2 | 3 | 4 | 5 | 6
  /**
   * Where the media of a cell is: after the text, or between the title and the description,
   * so a cell reads title, picture, caption.
   * @default 'end'
   */
  mediaPlacement?: 'end' | 'between'
  /** Size of the features' titles. `lg` sets them in the display font, as small headlines. @default 'md' */
  itemSize?: 'md' | 'lg'
  /** `showcase`: the index of the open feature. Use with `v-model:active`. @default 0 */
  active?: number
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
