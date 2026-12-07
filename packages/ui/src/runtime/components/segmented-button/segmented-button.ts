import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChoiceValue } from '../choice/choice'
import type { RippleSlots } from '../ripple/ripple'

/** `outlined`: one outlined container, segments split by the line. `tonal`: a tinted track without lines, the selected segment filled. */
export type SegmentedButtonVariant = 'outlined' | 'tonal'

export type SegmentedButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type SegmentedButtonSlots = {
  /** The outlined container around the segments. `class` goes here too. */
  root?: string
  /** Every segment, a button. */
  segment?: string
  /** The check mark of a selected segment. */
  check?: string
  /** A segment's own icon. */
  icon?: string
  /** A segment's text. */
  label?: string
} & PrefixedSlots<'ripple', RippleSlots>

/** The parts of one segment, for an option's own `ui`. */
export type SegmentedButtonSegmentSlots = Omit<SegmentedButtonSlots, 'root'>

/** One entry of `options`. Extra fields are passed on to the slot. */
export interface SegmentedButtonOption {
  value: ChoiceValue
  label?: string
  /** Material Symbols icon name. Without a `label`, set `ariaLabel`. */
  icon?: string
  /** Names a segment that only has an icon. */
  ariaLabel?: string
  disabled?: boolean
  /** Extra classes for the parts of this segment, after the component's. */
  ui?: SegmentedButtonSegmentSlots
  [key: string]: unknown
}

export interface SegmentedButtonProps {
  /** The segments, two to five. */
  options?: SegmentedButtonOption[]
  /** Any number can be selected, and `v-model` is a list. Otherwise one, or none. */
  multiple?: boolean
  /** One has to be selected. The last selection can then not be taken back by pressing it again. */
  required?: boolean
  /** How it looks: an outlined container, or a tinted track with the selected segment filled. @default 'outlined' */
  variant?: SegmentedButtonVariant
  /** Accent family of a selected segment. @default 'secondary' */
  color?: AccentFamily
  /** `xs` 28px, `sm` 36px, `md` 42px, `lg` 48px, `xl` 56px tall, as buttons are. @default 'md' */
  size?: SegmentedButtonSize
  /** The mark of a selected segment, or `false` for none. It takes the place of the segment's icon. @default 'check' */
  checkedIcon?: string | false
  disabled?: boolean
  /** Stretch to the container's width, with segments of equal width. */
  block?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SegmentedButtonSlots
}
