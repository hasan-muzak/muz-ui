import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

export type ClockVariant = 'columns' | 'dial'
export type ClockSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface ClockSlots {
  /** Around the columns or the dial. `class` goes here too. */
  root?: string
  /** A list of hours, minutes, seconds or AM and PM, in `columns`. */
  column?: string
  /** One time in a column. */
  option?: string
  /** The time above a dial. */
  display?: string
  /** The digits of the time and the colons between them. */
  digits?: string
  /** Hour, minute or second in it. */
  part?: string
  /** AM and PM beside it. */
  periods?: string
  /** AM or PM. */
  period?: string
  /** The face of the clock. */
  dial?: string
  /** The hand from the middle to the chosen number. */
  hand?: string
  /** A number on the face. */
  number?: string
}

/** What a clock and the fields with one have in common. */
export interface ClockOptions {
  /** Twelve hours with AM and PM, or 24. The language decides when not set. */
  hour12?: boolean
  /** Minutes from one to the next that is offered. 5 in columns and 1 on a dial when not set. */
  step?: number
  /** Seconds as well. */
  seconds?: boolean
  /** Says of a time, such as `14:30`, that it cannot be chosen. In a field with a date it gets that too. */
  disabledTimes?: (time: string, date?: string) => boolean
}

export interface ClockProps extends ClockOptions, SurfaceProps {
  /** Lists of hours and minutes, or the face of a clock. @default 'columns' */
  variant?: ClockVariant
  /** The first time that can be chosen, as `09:00`. */
  min?: string
  /** The last time that can be chosen. */
  max?: string
  /** Language tag. Inherits from the provider. */
  locale?: string
  /** @default 'primary' */
  color?: AccentFamily
  /** The dial is 144px (`xs`), 176px, 208px, 256px or 304px (`xl`) wide, with text to go with it. @default 'md' */
  size?: ClockSize
  /** It looks the same and nothing can be chosen. */
  readonly?: boolean
  disabled?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Corner size of what can be chosen, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ClockSlots
}
