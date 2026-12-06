import type { AccentFamily } from '../../color/roles'
import type { ResolvedScheme } from '../../config'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'
import type { LandingLineSpan, LandingMark } from '../landing-frame/landing-frame'

/** Space above and below the content, in steps of `--mz-section-pad`: none, half, one, one and a half. */
export type LandingSectionPad = 'none' | 'sm' | 'md' | 'lg'
/** Which of the section's edges have a line. */
export type LandingSectionDivider = 'top' | 'bottom' | 'both' | 'none'
/** A pattern behind the content. `glow` is a soft light of the tone. */
export type LandingSectionBackground = 'none' | 'dots' | 'grid' | 'hatch' | 'glow'
/** How many columns the cells of a section's grid have on a wide page. Fewer on narrow ones. */
export type LandingSectionColumns = 1 | 2 | 3 | 4 | 5 | 6

/** Named parts that accept extra classes through the `ui` prop. */
export interface LandingSectionSlots {
  root?: string
  /** What is behind the content: the pattern and the `background` slot. */
  background?: string
  /** The column the content is in, between the rails. */
  body?: string
  /** The grid of cells, with `columns`. */
  grid?: string
  /** The layer of lines and marks over the band. */
  lines?: string
  /** The line across the top or the bottom. */
  line?: string
  /** The column of the rails, which holds the marks. */
  rails?: string
  /** Each mark where lines cross. */
  mark?: string
  /** The column of the thin lines of `guides`, behind the content. */
  guides?: string
  /** Each thin column line of `guides`. */
  guide?: string
}

export interface LandingSectionProps {
  /** How the section looks. Takes the frame's, else `lined`. */
  look?: LandingLook
  /** Element to render. @default 'section' */
  as?: string
  /** Space above and below the content. @default 'md' */
  pad?: LandingSectionPad
  /** Lines at the section's edges. `top` in `lined` and `contrast`, `none` in the other looks. */
  divider?: LandingSectionDivider
  /** How far the lines go: the whole window, or between the rails. Takes the frame's, else `full`. */
  lines?: LandingLineSpan
  /** Mark where a line crosses a rail. Takes the frame's, else `plus` in `lined`, `square` in `contrast`, none in the others. */
  mark?: LandingMark
  /** The rails along this band. Takes the frame's, else on in `lined` and `contrast`. */
  rails?: boolean
  /** Thin column lines through the band, as many columns as this, with marks where they meet its lines. Takes the frame's. Hidden on narrow pages. */
  guides?: number
  /** A pattern behind the content. @default 'none' */
  background?: LandingSectionBackground
  /** How far the background goes: between the rails, or the whole window. @default 'page' */
  backgroundSpan?: 'page' | 'full'
  /**
   * Makes the content a grid with this many columns, and each child a cell. In `lined` and
   * `contrast` the cells touch and have lines between them with marks at their corners; in
   * the other looks they are apart, and cards in `cards` and `soft`. A cell takes `col-span-2`
   * and `row-span-2` for a bento. The cells' `::before` and `::after` are the marks.
   */
  columns?: LandingSectionColumns
  /** The content as wide as the window, past the rails, such as a picture from edge to edge. */
  bleed?: boolean
  /** Only the content: no lines, no marks, no card. For a header or a band that draws itself. */
  bare?: boolean
  /**
   * In `cards`, the content is one card on the muted page. For content of the page's own, such
   * as text, a picture or a form. Leave it off around a landing block: blocks draw their own
   * cards, and a card in a card is what this avoids. Without `columns` only.
   */
  panel?: boolean
  /**
   * For a block that draws lines of its own, such as a feature grid, stats or pricing plans:
   * in `lined` the content reaches the rails so its lines meet them; in the other looks it
   * keeps the gutter.
   */
  flush?: boolean
  /** A band in this colour scheme, with its own background, such as a dark band in a light page. */
  scheme?: ResolvedScheme
  /**
   * In `contrast`, a dark band across the window, as the hero is, for a block that is a dark
   * box in that look (features, stats, quotes, logos, a call to action, the footer): the block
   * draws no box of its own, the band is its box. The other looks leave it as it is.
   */
  band?: boolean
  /** Accent family of `glow` and the tinted cells of `soft`. The frame's or section's, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: LandingSectionSlots
}
