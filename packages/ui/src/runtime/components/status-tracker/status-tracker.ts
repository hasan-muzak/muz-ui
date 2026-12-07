import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { StatusDotSlots, StatusName } from '../status-dot/status-dot'
import type { TooltipSlots } from '../tooltip/tooltip'

export type StatusTrackerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** What `ui` of one bar reaches: the bar, and its tooltip with what is in it. */
export type StatusTrackerItemSlots = {
  bar?: string
  /** The date at the top of its tooltip. */
  detailDate?: string
} & PrefixedSlots<'tooltip', TooltipSlots> & PrefixedSlots<'dot', StatusDotSlots>

/** One bar: a day, an hour or a check. */
export interface StatusTrackerItem {
  /** Tells bars apart, for Vue. @default its position */
  key?: string | number
  /** The state, which sets the colour. @default 'unknown' */
  status?: StatusName
  /** Any accent family in place of the status's colour. */
  color?: LabelColor
  /** What its tooltip says, such as `2 incidents`. The status's name without it. */
  label?: string
  /** When it was, as it should be shown, such as `Dec 6, 2026`. At the top of its tooltip. */
  date?: string
  /** Extra classes for this bar's parts, after those `ui` gives every bar. */
  ui?: StatusTrackerItemSlots
}

/** Named parts that accept extra classes through the `ui` prop. */
export type StatusTrackerSlots = {
  /** Around everything. `class` goes here too. */
  root?: string
  /** The line with the title and the summary. */
  header?: string
  title?: string
  /** The value at the end of the header, such as the uptime. */
  summary?: string
  /** The row of bars, which takes the arrow keys. */
  bars?: string
  /** One bar. Its colour is that of its status. */
  bar?: string
  /** The date at the top of a bar's tooltip. */
  detailDate?: string
  /** The line under the bars with the captions at either end. */
  footer?: string
  /** The caption under the first bar, such as `90 days ago`. */
  start?: string
  /** The caption under the last bar, such as `Today`. */
  end?: string
  /** Made-up bars with `emptyText` over them. */
  empty?: string
  /** A made-up bar. */
  ghost?: string
  /** The text over the made-up bars. */
  emptyText?: string
  /** A bar while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & PrefixedSlots<'skeleton', SkeletonSlots> & PrefixedSlots<'tooltip', TooltipSlots> & PrefixedSlots<'dot', StatusDotSlots>

export interface StatusTrackerProps {
  /** The bars, oldest first. Each fills an equal share of the width. */
  items?: StatusTrackerItem[] | null
  /** Text above the bars, at the start. Use the `title` slot for markup. Also names the bars for screen readers. */
  title?: string
  /** Text above the bars, at the end, such as `99.98% uptime`. Use the `summary` slot for markup. */
  summary?: string
  /** Caption under the first bar, such as `90 days ago`. Use the `start` slot for markup. */
  start?: string
  /** Caption under the last bar, such as `Today`. Use the `end` slot for markup. */
  end?: string
  /** Height of the bars and size of the text: `xs` 16px, `sm` 24px, `md` 32px, `lg` 40px, `xl` 48px tall. @default 'md' */
  size?: StatusTrackerSize
  /** Corners of the bars, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Bars are on their way. Without bars there are skeletons. */
  loading?: boolean
  /** Bars that stand in while it loads, and behind `emptyText` without any. @default 30 */
  placeholderBars?: number
  /** Shown without bars. @default 'No data' */
  emptyText?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: StatusTrackerSlots
}
