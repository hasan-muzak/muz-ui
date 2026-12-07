import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type SkeletonShape = 'text' | 'box' | 'circle'
export type SkeletonAnimation = 'pulse' | 'wave' | 'none'

/** Named parts that accept extra classes through the `ui` prop. */
export interface SkeletonSlots {
  /** Around the lines, or the box or circle itself. `class` goes here too. */
  root?: string
  /** What is in the slot, kept for its size and hidden. */
  content?: string
  /** One line of `text`, or the box or circle. */
  bar?: string
}

export interface SkeletonProps {
  /** `text` is as tall as a line of the text around it, so nothing moves when the text arrives. Give a `box` and a `circle` their size with classes. @default 'text' */
  shape?: SkeletonShape
  /** Number of lines of `text`. The last one is shorter. @default 1 */
  lines?: number
  /** `pulse` fades in and out, `wave` sends a light across. Still by default: a page with a lot of them would flicker. @default 'none' */
  animation?: SkeletonAnimation
  /** With something in the slot: cover it, as large as it is. With `false` only the slot is there. @default true */
  loading?: boolean
  /** Read by screen readers, such as `Loading`. Once for everything that is loading is enough. */
  label?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SkeletonSlots
}
