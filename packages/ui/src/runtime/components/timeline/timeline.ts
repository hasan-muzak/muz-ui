import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { AvatarData } from '../avatar/avatar'

export type TimelineVariant = 'plain' | 'card'
export type TimelineDotVariant = 'tonal' | 'filled' | 'outlined'
export type TimelineSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type TimelineOrientation = 'vertical' | 'horizontal'
export type TimelineSide = 'start' | 'end'
export type TimelineLine = 'solid' | 'dashed'
export type TimelineAlign = 'start' | 'center'
export type TimelineTimePlacement = 'end' | 'top' | 'bottom' | 'opposite'

/** Named parts of a timeline that accept extra classes through the `ui` prop. */
export interface TimelineSlots {
  root?: string
  list?: string
}

/** Named parts of an event that accept extra classes through the `ui` prop. */
export interface TimelineItemSlots {
  root?: string
  /** The circle. */
  dot?: string
  /** The line to the next one. */
  line?: string
  /** Title, description and whatever else is in it. The box of a `card`. */
  content?: string
  title?: string
  description?: string
  time?: string
}

/** Settings a timeline hands to everything in it. */
export interface TimelineLookProps extends SurfaceProps {
  /** `card` puts each event in a box. @default 'plain' */
  variant?: TimelineVariant
  /** Look of the circles. @default 'tonal' */
  dotVariant?: TimelineDotVariant
  /** Accent family of the circles, or `neutral` for grey. @default 'neutral' */
  color?: LabelColor
  /** How the line looks. @default 'solid' */
  line?: TimelineLine
  /** Accent family of the line. @default 'neutral' */
  lineColor?: LabelColor
  /** Where the time is: at the `end` of the title, above or below the text, or on the other side of the line. @default 'end', and 'opposite' when it alternates or is horizontal */
  timePlacement?: TimelineTimePlacement
  /** Corner size of the circles, or of the boxes in `card`. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

export interface TimelineProps extends TimelineLookProps {
  /** The events, in the order they are shown. Use the default slot for `MTimelineItem`s. */
  items?: TimelineItemData[]
  /** A horizontal one scrolls when there is no room. @default 'vertical' */
  orientation?: TimelineOrientation
  /** Side of the line the events are on. `alternate` and `alternate-reverse` use both, and one where there is no room. `start` is above a horizontal line. @default 'end' */
  side?: TimelineSide | 'alternate' | 'alternate-reverse'
  /** Where the circle is along its event: beside the title, or in the middle. @default 'start' */
  align?: TimelineAlign
  /** `xs` to `xl` have text of 11, 11, 14, 14 and 16px, and circles of 16, 20, 24, 32 and 40px for an icon. @default 'md' */
  size?: TimelineSize
  /** Size of the circles: a number (`40` is `2.5rem`) or any CSS length. Follows `size` when not set. */
  dotSize?: number | string
  /** Space between the events: a number or any CSS length. Follows `size` when not set. */
  gap?: number | string
  /** Space between the line and the circles: a number or any CSS length. `0` joins them. @default 4 */
  lineInset?: number | string
  /** Lets the line run on before the first event or after the last one, and fade out. */
  extend?: 'start' | 'end' | 'both'
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TimelineSlots
}

export interface TimelineItemProps extends TimelineLookProps {
  /** What happened. Use the `title` slot for markup. */
  title?: string
  /** Smaller or quieter text below. Use the default slot for more than that. */
  description?: string
  /** When it was, as it is shown. */
  time?: string
  /** The same for machines, such as `2026-12-05T09:30`. */
  datetime?: string
  /** Material Symbols name in the circle. */
  icon?: string
  /** Address of a picture in place of the circle, or an object with the props of `MAvatar`. */
  avatar?: string | AvatarData
  /** It is going on now: shows a spinner in the circle. */
  loading?: boolean
  /** A label between the events, such as a day. It has no circle. */
  heading?: boolean
  /** Side of the line it is on, in a timeline that alternates or is horizontal. */
  side?: TimelineSide
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TimelineItemSlots
}

/** One event as data: the props of `MTimelineItem`. Extra fields are passed on to the slots. */
export interface TimelineItemData extends TimelineItemProps {
  [key: string]: unknown
}
