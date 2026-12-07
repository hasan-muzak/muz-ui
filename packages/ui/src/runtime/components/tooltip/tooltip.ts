import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

export type TooltipVariant = 'plain' | 'surface'
export type TooltipSide = 'top' | 'right' | 'bottom' | 'left'
export type TooltipAlign = 'start' | 'center' | 'end'

/** Named parts of the tooltip that accept extra classes through the `ui` prop. */
export interface TooltipSlots {
  /** The tooltip itself: its box, colour, corners and text. */
  root?: string
  /** The point towards what it is about, with `arrow`. */
  arrow?: string
}

export interface TooltipProps extends SurfaceProps {
  /** What the tooltip says. Without text and without a `content` slot there is no tooltip. */
  text?: string
  /** `plain` is inverted and suits a few words. `surface` looks like a card and suits a sentence or two. @default 'plain' */
  variant?: TooltipVariant
  /** Preferred side. It moves to the opposite one when there is no room. @default 'top' */
  side?: TooltipSide
  /** Position along that side. @default 'center' */
  align?: TooltipAlign
  /** Distance to the element, in pixels. @default 6 */
  offset?: number
  /** Show an arrow pointing at the element. */
  arrow?: boolean
  /** Milliseconds to hover before it opens. Moving on to another tooltip and keyboard focus skip it. @default 500 */
  delay?: number
  /** Never open. */
  disabled?: boolean
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the tooltip. Other attributes go to the element it belongs to. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TooltipSlots
}
