import type { ComputedRef, InjectionKey } from 'vue'
import type { AccentFamily } from '../../color/roles'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'

/** The shape where a line crosses a rail or another line. `none` draws the lines alone. */
export type LandingMark = 'plus' | 'square' | 'dot' | 'circle' | 'diamond' | 'none'
/** How far a section's lines go: across the whole window, or between the rails. */
export type LandingLineSpan = 'full' | 'page'

/** What a frame tells the sections in it. Each is `undefined` when the frame was not told. */
export interface LandingFrameContext {
  mark: ComputedRef<LandingMark | undefined>
  lines: ComputedRef<LandingLineSpan | undefined>
  rails: ComputedRef<boolean | undefined>
  guides: ComputedRef<number | undefined>
}

export const LANDING_FRAME: InjectionKey<LandingFrameContext> = Symbol('mz-landing-frame')

/**
 * The mark of a look when none is chosen: lines only have marks in `lined` and `contrast`, a
 * hollow square, as the landing blocks draw in their grids.
 */
export function lookMark(look: LandingLook): LandingMark {
  return lookHasLines(look)
    ? 'square'
    : 'none'
}

/** The pattern outside the rails. */
export type LandingEdge = 'none' | 'dots' | 'hatch'

/** Whether a look draws rails and lines between sections. */
export function lookHasLines(look: LandingLook): boolean {
  return look === 'lined' || look === 'contrast'
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface LandingFrameSlots {
  root?: string
  /** The column between the rails, behind the sections. */
  rails?: string
}

export interface LandingFrameProps {
  /**
   * How every block inside looks: `lined` (rails, lines and marks), `plain` (no lines, much
   * space), `cards` (floating cards on a muted page), `contrast` (strong lines, dark bands,
   * heavy type) or `soft` (tinted surfaces from `color`, round shapes). A block's own `look` wins.
   * @default 'lined'
   */
  look?: LandingLook
  /** Width of the page between the rails (`--mz-page-width`). A number is px, written in rem. @default '75rem' */
  width?: number | string
  /** Space inside the rails (`--mz-page-gutter`). A number is px, written in rem. @default '1.5rem', '1rem' on a phone */
  gutter?: number | string
  /** Mark where a section's line crosses a rail. Sections take it unless they have their own. `square` in `lined` and `contrast`. */
  mark?: LandingMark
  /** How far the lines between sections go. Sections take it unless they have their own. @default 'full' */
  lines?: LandingLineSpan
  /** The two vertical lines at the page's edges. On in `lined` and `contrast`. */
  rails?: boolean
  /**
   * A strip of pattern outside each rail, in the frame's colour, which fades towards the
   * window's edge: `dots` a print screen, `hatch` fine diagonal lines. It shows where the
   * window is wider than the page.
   * @default 'none'
   */
  edge?: LandingEdge
  /** Thin column lines inside every section, as many columns as this, with marks where they cross a section's lines. */
  guides?: number
  /**
   * Accent of the page: every block inside without a `color` of its own takes it. Without one,
   * `tertiary` in `soft` (its tints of the near-black `primary` would be grey) and `primary` in
   * the other looks.
   */
  color?: AccentFamily
  /** Element to render. @default 'div' */
  as?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: LandingFrameSlots
}
