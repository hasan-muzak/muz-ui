import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'

/** Named parts that accept extra classes through the `ui` prop. */
export interface HighlightSlots {
  /** The whole text. `class` goes here too. */
  root?: string
  /** What was found. */
  mark?: string
}

export interface HighlightProps {
  text: string
  /** What to look for. Capitals and accents do not matter, and the words can be anywhere. */
  query?: string
  /** Accent family of the mark. A marker's yellow, as a search result reads, on any surface and in both schemes. @default 'warning' */
  color?: AccentFamily
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: HighlightSlots
}
