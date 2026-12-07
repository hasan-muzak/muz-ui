import type { ComputedRef, InjectionKey } from 'vue'
import type { RemoveButtonSlots } from '../../internal/remove-button'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { PopoverSlots } from '../popover/popover'
import type { RippleSlots } from '../ripple/ripple'

export type TagVariant = 'tonal' | 'outlined' | 'filled'
export type TagSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type TagSlots = {
  /** The tag. `class` goes here too. */
  root?: string
  /** Everything but the remove button. The link, if it is one. */
  action?: string
  dot?: string
  /** The icon, and the spinner while it is busy. */
  icon?: string
  /** The picture. Its own parts follow: `avatarImage`, `avatarInitials`… */
  avatar?: string
  /** Around the name and the label. */
  text?: string
  name?: string
  label?: string
  /** The button that takes it away. Its own parts follow: `removeIcon`, `removeRipple`… */
  remove?: string
} & PrefixedSlots<'avatar', AvatarSlots>
& PrefixedSlots<'remove', RemoveButtonSlots>
& PrefixedSlots<'ripple', RippleSlots>
& PrefixedSlots<'spinner', SpinnerSlots>

/** The `tag*` parts of a group, for every tag in it. */
export const TAG_UI: InjectionKey<ComputedRef<TagSlots | undefined>> = Symbol('mz-tag-ui')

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
  /** Extra classes for the parts of this tag, after the group's `tag*` ones. */
  ui?: TagSlots
  [key: string]: unknown
}

export type TagGroupSlots = {
  /** The list. `class` goes here too. */
  root?: string
  /** One tag's place in the list. */
  item?: string
  /** The place of the tag that says how many more there are. */
  countItem?: string
  /** The tag that says how many more there are. Its own parts follow: `moreLabel`… */
  more?: string
  /** The popover with the rest. Its own parts follow: `popoverArrow`… */
  popover?: string
  /** The list of the rest, in the popover. */
  hiddenList?: string
} & PrefixedSlots<'tag', TagSlots>
& PrefixedSlots<'more', TagSlots>
& PrefixedSlots<'popover', PopoverSlots>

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
  /** Extra classes per part of the group, and of every tag in it under `tag`: `tagLabel`, `tagRemove`… */
  ui?: TagGroupSlots
}
