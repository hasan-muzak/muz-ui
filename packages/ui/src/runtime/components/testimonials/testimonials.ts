import type { LandingBlockProps, LandingLink, LandingLogo } from '../../internal/landing'

/**
 * `grid` cells of the same size, `masonry` a wall of quotes of any length, `single` one big
 * quote, `marquee` columns that move up and down at their own speed, `carousel` one big quote
 * at a time with arrows and dots.
 */
export type TestimonialsLayout = 'grid' | 'masonry' | 'single' | 'marquee' | 'carousel'

/** What someone said. */
export interface TestimonialItem {
  quote: string
  /** Who said it. */
  name: string
  /** Their job: "Head of platform". */
  role?: string
  company?: string
  /** A picture of them. Without it, their initials. */
  avatar?: string
  /** The logo of their company: one of ours by name, an SVG as markup, or `{ viewBox, body }`. Shown big in `single` and `carousel`. */
  logo?: LandingLogo
  /** Their name on a platform: `@ada`. With `platform`, the quote looks like a post. */
  handle?: string
  /** Where they said it, with its logo in the corner: `x`, `linkedin`, `bluesky`, `github`, `youtube`, `discord`. */
  platform?: string
  /** When, as it should read: "Mar 3, 2026". */
  date?: string
  /** The same as a machine date (`2026-03-03`), for the `time` element. */
  datetime?: string
  /** Stars, out of 5. Read as "4.5 out of 5". */
  rating?: number
  /** A figure the quote is about, shown big: `{ value: '40%', label: 'lower costs' }`. */
  metric?: { value: string, label: string }
  /** Where the whole story or the post is. */
  link?: LandingLink
  /** Stands out: a dark cell, or a light one in the dark band of `contrast`. */
  featured?: boolean
}

/** Every text of the block, for other languages. */
export interface TestimonialsMessages {
  /** What a screen reader says for the stars. */
  rating: string
  /** Name of the carousel. */
  carousel: string
  /** Name of a slide: `{index}` of `{count}`. */
  slide: string
  previous: string
  next: string
  /** A dot of the carousel. */
  goTo: string
  /** Before the platform's name, for screen readers: "Posted on X". */
  postedOn: string
}

export const TESTIMONIALS_MESSAGES: TestimonialsMessages = {
  rating: '{value} out of {max}',
  carousel: 'Testimonials',
  slide: '{index} of {count}',
  previous: 'Previous testimonial',
  next: 'Next testimonial',
  goTo: 'Show testimonial {index}',
  postedOn: 'Posted on {platform}',
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface TestimonialsSlots {
  root?: string
  header?: string
  title?: string
  description?: string
  grid?: string
  item?: string
  quote?: string
  author?: string
  name?: string
  role?: string
  logo?: string
  metric?: string
  media?: string
  /** The arrows and dots of the carousel. */
  controls?: string
}

export interface TestimonialsProps extends LandingBlockProps {
  items: TestimonialItem[]
  /** @default 'grid' */
  layout?: TestimonialsLayout
  /** Columns of `grid`, `masonry` and `marquee` on a wide container. @default 3 */
  columns?: 2 | 3 | 4
  /** Seconds for a column of the marquee to pass once; the others are a little slower. @default 50 */
  duration?: number
  /** Height of the marquee's columns, in px (written in rem) or any length. @default 576 */
  height?: number | string
  /** Marks where the lines between cells cross (`lined` and `contrast`), measured after mounting. @default true */
  marks?: boolean
  /** A line around the grid, for a block that is not inside a frame (`lined` and `contrast`). */
  bordered?: boolean
  /** Every text, over the English ones. */
  messages?: Partial<TestimonialsMessages>
  /** Extra classes per part. */
  ui?: TestimonialsSlots
}
