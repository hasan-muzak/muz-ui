import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

/** What a checkbox or radio button stands for in a list of values. */
export type ChoiceValue = string | number | boolean
export type ChoiceVariant = 'plain' | 'card'
export type ChoiceSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** Size of the box, circle or switch alone. */
export type ChoiceControlSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type ChoiceControlPosition = 'start' | 'end'

/** Named parts that accept extra classes through the `ui` prop. */
export interface ChoiceSlots {
  root?: string
  /** The invisible native input. It covers the whole component. */
  input?: string
  /** The box or circle. */
  control?: string
  /** The check mark or dot. */
  mark?: string
  /** The moving part of a switch. */
  thumb?: string
  /** Text inside a switch. */
  trackText?: string
  icon?: string
  text?: string
  label?: string
  sublabel?: string
  badge?: string
  description?: string
  error?: string
  actions?: string
}

/** Settings a group hands to everything in it. */
export interface ChoiceLookProps extends SurfaceProps {
  /** `card` puts it in a container that shows the selection. @default 'plain' */
  variant?: ChoiceVariant
  /** Accent family. @default 'primary' */
  color?: AccentFamily
  /** Size of the text, the spacing and the control: 12px text at `xs` and `sm`, 14px at `md`, 16px at `lg`, 18px at `xl`. @default 'md' */
  size?: ChoiceSize
  /** Size of the control alone. Follows `size` when not set. */
  controlSize?: ChoiceControlSize
  /** Side of the text the control is on. `end` takes the full width. @default 'start' */
  controlPosition?: ChoiceControlPosition
  /** Corner size of the card, or of the box without one. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

export interface ChoiceProps extends ChoiceLookProps {
  /** Text next to the control. Use the default slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Quieter text after the label. */
  sublabel?: string
  /** Text of a small badge after the label. Use the `badge` slot for other colours. */
  badge?: string
  /** Text below the label. */
  description?: string
  /** Material Symbols icon before the text. */
  icon?: string
  /** Message below the description. Also marks it as invalid. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** Shows a spinner and blocks changes. Unlike `disabled` it keeps focus and is still part of a submitted form. */
  loading?: boolean
  disabled?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ChoiceSlots
}

/** One entry of a group's `options`. Extra fields are passed on to the slots. */
export interface ChoiceOption {
  value: ChoiceValue
  label?: string
  sublabel?: string
  badge?: string
  description?: string
  icon?: string
  loading?: boolean
  disabled?: boolean
  [key: string]: unknown
}

export type ChoiceOrientation = 'vertical' | 'horizontal'

export interface ChoiceGroupSlots {
  root?: string
  label?: string
  description?: string
  /** The element around the choices. */
  items?: string
  error?: string
}

export interface ChoiceGroupProps extends ChoiceLookProps {
  /** Names the group. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Text below the label. */
  description?: string
  /** The choices, when they come from data. Otherwise put them in the default slot. */
  options?: ChoiceOption[]
  /** `horizontal` puts them next to each other, wrapping when needed. @default 'vertical' */
  orientation?: ChoiceOrientation
  /** Equal columns, as many as fit the group's own width up to this number. Replaces `orientation`. */
  columns?: 1 | 2 | 3 | 4
  /** Message below the choices. Also marks the group as invalid. */
  error?: string
  /** Marks the group as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** Blocks changes, with a spinner on the choice that was just changed, or on all of them if none was. */
  loading?: boolean
  disabled?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part of the group. Set the parts of every choice through the provider's `defaults`. */
  ui?: ChoiceGroupSlots
}
