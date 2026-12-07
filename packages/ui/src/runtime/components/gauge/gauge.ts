import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type GaugeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Width, where 16 is `1rem`. Also needed to draw it, so it is not a class. */
export const GAUGE_SIZE: Record<GaugeSize, number> = {
  xs: 72,
  sm: 112,
  md: 160,
  lg: 216,
  xl: 280,
}

/** A stretch of the scale with its own colour, such as `ok`, `high`, `too high`. */
export interface GaugeBand {
  /** Where it ends. It begins where the one before ends, the first at `min`. */
  to: number
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. */
  color: ChartColor
  /** Said after the value to screen readers, such as `High`. */
  label?: string
}

/** How the value is written: options for `Intl.NumberFormat`, or a function. */
export type GaugeFormat = Intl.NumberFormatOptions | ((value: number) => string)

/** What the default slot and `#label` receive. */
export interface GaugeScope {
  value: number | null
  /** The value, written with `format`. */
  text: string
  /** From 0 at `min` to 1 at `max`. */
  fraction: number
  /** The band the value is in. */
  band?: GaugeBand
}

/** Named parts that accept extra classes through the `ui` prop. */
export type GaugeSlots = {
  /** Around it all, `class` goes here too. */
  root?: string
  /** The drawing with the value over it. */
  dial?: string
  /** The drawing. */
  svg?: string
  /** The whole arc, behind. */
  track?: string
  /** A stretch of the arc in the colour of a band, behind. */
  band?: string
  /** The arc up to the value. */
  bar?: string
  /** The mark across the arc at `target`. */
  target?: string
  /** What is in the middle: the value and the label. */
  content?: string
  /** The value. */
  value?: string
  /** The `label` below it. */
  label?: string
  /** The row of `min` and `max` below the ends. */
  limits?: string
  /** `min` or `max`. */
  limit?: string
  /** The value while it loads. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & PrefixedSlots<'skeleton', SkeletonSlots>

export interface GaugeProps {
  /** Where it stands, from `min` to `max`. Without one (or with `null`) the arc is empty. */
  value?: number | null
  /** @default 0 */
  min?: number
  /** @default 100 */
  max?: number
  /** What it measures, such as `CPU`: below the value, and its name for screen readers. */
  label?: string
  /** How wide the arc is, in degrees: `180` a half circle, `270` three quarters. From 30 to 340. @default 180 */
  angle?: number
  /** Stretches of the scale in their own colours. The arc up to the value takes the colour of the one it is in. */
  bands?: GaugeBand[]
  /** A mark across the arc, such as a goal. */
  target?: number
  /** Of the arc up to the value, without `bands`. A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. @default 'primary' */
  color?: ChartColor
  /** How the value and the limits are written: options for `Intl.NumberFormat`, or a function. */
  format?: GaugeFormat
  /** Text in place of the value, such as `Good`. Also read by screen readers. */
  valueText?: string
  /** Write `min` and `max` below the ends of the arc. */
  showLimits?: boolean
  /** `xs` 72px, `sm` 112px, `md` 160px, `lg` 216px, `xl` 280px wide, or a number (`64` is `4rem`). @default 'md' */
  size?: GaugeSize | number
  /** Thickness of the arc, in the unit of `size`. A tenth of the size when not set. */
  thickness?: number
  /** The value is on its way: a skeleton stands in for it. */
  loading?: boolean
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: GaugeSlots
}
