import type { LandingBlockProps } from '../../internal/landing'

export type StatsLayout = 'row' | 'aside'

/** One figure. */
export interface StatItem {
  /** The figure, as it should read: `99.99%`, `2.5x`, `12,000`. */
  value: string | number
  /** Smaller, after the figure: `ms`, `+`, `/mo`. */
  unit?: string
  /** What the figure counts. */
  label: string
  /** A line more about it. */
  description?: string
  /** Material Symbols icon above the figure. */
  icon?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface StatsSlots {
  root?: string
  header?: string
  title?: string
  description?: string
  /** The list of figures. */
  grid?: string
  item?: string
  icon?: string
  value?: string
  unit?: string
  label?: string
  /** The line below the label. */
  note?: string
}

export interface StatsProps extends LandingBlockProps {
  items: StatItem[]
  /** `row` cells under the heading, `aside` the heading beside the figures. @default 'row' */
  layout?: StatsLayout
  /** Columns on a wide container. As many as there are figures, up to 4, when not set. */
  columns?: 1 | 2 | 3 | 4
  /** Centre the text of each cell. */
  centered?: boolean
  /** Marks where the lines between cells cross (`lined` only), measured after mounting. @default true */
  marks?: boolean
  /** A line around the grid, for a block that is not inside a frame (`lined` only). */
  bordered?: boolean
  /** Extra classes per part. */
  ui?: StatsSlots
}
