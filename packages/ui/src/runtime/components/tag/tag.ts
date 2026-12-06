import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { AvatarData } from '../avatar/avatar'

export type TagVariant = 'tonal' | 'outlined' | 'filled'
export type TagSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface TagSlots {
  root?: string
  /** Everything but the remove button. The link, if it is one. */
  action?: string
  dot?: string
  icon?: string
  avatar?: string
  name?: string
  label?: string
  remove?: string
}

/** Settings a group hands to everything in it. */
export interface TagLookProps {
  /** Emphasis. @default 'tonal' */
  variant?: TagVariant
  /** Accent family, or `neutral` for grey. @default 'neutral' */
  color?: LabelColor
  /** `xs` 18px, `sm` 20px, `md` 24px, `lg` 28px, `xl` 32px tall. @default 'md' */
  size?: TagSize
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Show a button that asks to remove it. Delete and Backspace do the same. The app removes it, on `remove`. */
  removable?: boolean
  /** What the remove button does, read before the text. @default 'Remove' */
  removeLabel?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

export interface TagProps extends TagLookProps {
  /** Text. Use the default slot for markup. */
  label?: string
  /** What the text is a value of: `env` in `env: production`. */
  name?: string
  /** Leading Material Symbols icon name. */
  icon?: string
  /** A dot before the text: in the accent colour, or in any CSS colour for tags people colour themselves. */
  dot?: boolean | string
  /** Address of a small round picture before the text, or an object with the props of `MAvatar`. */
  avatar?: string | AvatarData
  /** Makes it a link. */
  href?: string
  /** Element or component to render when it can be pressed, such as `button` or `NuxtLink`. */
  as?: string | object
  /** It is being removed or changed: shows a spinner and blocks the remove button. */
  loading?: boolean
  disabled?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TagSlots
}

/** One entry of a group's `tags`. Extra fields are passed on to the slot and events. */
export interface TagData {
  label: string
  /** Tells tags with the same label apart. */
  value?: string | number
  name?: string
  icon?: string
  dot?: boolean | string
  avatar?: string | AvatarData
  color?: LabelColor
  href?: string
  removable?: boolean
  loading?: boolean
  disabled?: boolean
  [key: string]: unknown
}

export interface TagGroupSlots {
  root?: string
  /** The tag that says how many more there are. */
  more?: string
  /** The popover with the rest. */
  popover?: string
}

export interface TagGroupProps extends TagLookProps {
  /** Strings, or objects with a `label` and more. With `v-model:tags`, removed ones are taken out for you. */
  tags?: (string | TagData)[]
  /** Show this many, and the rest in a popover behind a `+3`. */
  max?: number
  /** Read after the number of hidden tags. @default 'more' */
  moreLabel?: string
  disabled?: boolean
  /** Extra classes for the list. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part of the group. Set the parts of every tag through the provider's `defaults`. */
  ui?: TagGroupSlots
}
