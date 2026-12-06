import type { AccentFamily } from '../../color/roles'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'

/** `sm`, `md` and `lg` titles: about 24–30, 30–36 and 36–48px, by the room the header has. */
export type SectionHeaderSize = 'sm' | 'md' | 'lg'
/** `stack` is everything in one column; `split` the title on the start side, the description and actions on the end. */
export type SectionHeaderLayout = 'stack' | 'split'

/** Named parts that accept extra classes through the `ui` prop. */
export interface SectionHeaderSlots {
  root?: string
  /** The box of the layout inside the root, which is a container for the sizes. */
  inner?: string
  /** The eyebrow and the title. */
  lead?: string
  eyebrow?: string
  title?: string
  /** The words of the title in the accent colour. */
  highlight?: string
  /** The description and the actions. */
  body?: string
  description?: string
  actions?: string
  /** What the default slot puts below. */
  bottom?: string
}

export interface SectionHeaderProps {
  /** A short word above the title, such as the name of a feature. A mono label in `lined`, a pill in `cards` and `soft`. */
  eyebrow?: string
  title?: string
  /** Words of the title to set in the accent colour, such as its last two. Ignored when the title does not have them. */
  highlight?: string
  /** One or two sentences below the title. */
  description?: string
  /** @default 'start' */
  align?: 'start' | 'center'
  /** @default 'stack' */
  layout?: SectionHeaderLayout
  /** @default 'md' */
  size?: SectionHeaderSize
  /** Level of the title's heading. @default 2 */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** How it looks. Takes the frame's or the section's, else `lined`. */
  look?: LandingLook
  /** Accent family of the eyebrow. The frame's or section's, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SectionHeaderSlots
}
