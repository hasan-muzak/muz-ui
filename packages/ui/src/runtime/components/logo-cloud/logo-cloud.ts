import type { LandingBlockProps, LandingLink, LandingLogo } from '../../internal/landing'

/**
 * `row` the logos in one row after the label, `grid` cells under it, `list` a logo with its
 * name and a line about what they did, as a case study.
 */
export type LogoCloudLayout = 'row' | 'grid' | 'list'

/** A customer, partner or backer. */
export interface LogoCloudItem {
  /** Their name. Said to screen readers, and shown when there is no logo. */
  name: string
  /** One of our logos by name, an SVG as markup, or `{ viewBox, body }`. */
  logo?: LandingLogo
  /** A picture of the logo instead. */
  src?: string
  /** Height of this logo in px (written in rem), as wide logos look larger than square ones. */
  height?: number
  /** One line about them, shown in `list`: "Cut build times by 60%". */
  description?: string
  /** Where the logo leads: their story, or their site. */
  link?: LandingLink
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface LogoCloudSlots {
  root?: string
  header?: string
  title?: string
  description?: string
  /** "Trusted by teams at". */
  label?: string
  grid?: string
  item?: string
  logo?: string
  name?: string
  /** The line of an item in `list`. */
  note?: string
}

export interface LogoCloudProps extends LandingBlockProps {
  items: LogoCloudItem[]
  /** @default 'row' */
  layout?: LogoCloudLayout
  /** A few words before or above the logos: "Trusted by teams at". */
  label?: string
  /** Columns of `grid` and `list` on a wide container. @default 5 for `grid`, 3 for `list` */
  columns?: 2 | 3 | 4 | 5 | 6
  /**
   * The logos move in a loop. They stop under the pointer and while focus is inside, and stand
   * still in a wrapped row with `disableAnimation` or when the reader asked for less motion.
   */
  marquee?: boolean
  /** Rows of the marquee. Logos are dealt among them, and every other row moves the other way. @default 1 */
  rows?: number
  /** Seconds for the logos of a row to pass once. @default 40 */
  duration?: number
  /** Space between logos of the marquee in px (written in rem), or any length. 0 between cells of `lined`. */
  gap?: number | string
  /** Fade the marquee out at both ends. @default true */
  fade?: boolean
  /** Logos are grey until the pointer is on them. @default true */
  monochrome?: boolean
  /** Height of the logos in px, written in rem. @default 28 */
  logoHeight?: number
  /** Marks where the lines between cells cross (`lined` and `contrast`), measured after mounting. @default true */
  marks?: boolean
  /** A line around the logos, for a block that is not inside a frame (`lined` and `contrast`). */
  bordered?: boolean
  /** Extra classes per part. */
  ui?: LogoCloudSlots
}
