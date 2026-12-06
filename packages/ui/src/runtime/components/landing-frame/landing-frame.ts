import type { ComputedRef, InjectionKey } from 'vue'
import type { AccentFamily } from '../../color/roles'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'
import { computed, inject, provide } from 'vue'
import { TONE_CLASS } from '../../utils/tone'

/** The shape where a line crosses a rail or another line. `none` draws the lines alone. */
export type LandingMark = 'plus' | 'square' | 'dot' | 'circle' | 'none'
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
 * Provided by a frame and a section: a tone is chosen around. A block without a `color` then
 * takes that one, and sets `primary` only when it stands alone.
 */
export const LANDING_TONE: InjectionKey<true> = Symbol('mz-landing-tone')

/** The tone class of a landing block: its own `color`, else none inside a frame or section, else `primary`. */
export function useLandingTone(color: () => AccentFamily | undefined, provides = false): ComputedRef<string | undefined> {
  const around = inject(LANDING_TONE, false)
  if (provides)
    provide(LANDING_TONE, true)
  return computed(() => {
    const own = color()
    return own
      ? TONE_CLASS[own]
      : around
        ? undefined
        : TONE_CLASS.primary
  })
}

/**
 * The mark of a look when none is chosen: lines only have marks in `lined` and `contrast`, a
 * hollow square, as the landing blocks draw in their grids.
 */
export function lookMark(look: LandingLook): LandingMark {
  return lookHasLines(look)
    ? 'square'
    : 'none'
}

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
  /** Thin column lines inside every section, as many columns as this, with marks where they cross a section's lines. */
  guides?: number
  /** Accent family of the page, which `soft` tints its surfaces and glows with. @default 'primary' */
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
