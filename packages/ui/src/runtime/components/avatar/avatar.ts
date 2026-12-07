import type { Radius } from '../../utils/radius'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { PopoverSlots } from '../popover/popover'
import type { RippleSlots } from '../ripple/ripple'

export type AvatarVariant = 'tonal' | 'outlined' | 'filled'
/** `auto` gives every name a colour of its own, `inherit` takes the one of the text around it. */
export type AvatarColor = LabelColor | 'auto' | 'inherit'
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type AvatarSlots = {
  root?: string
  /** The shape around the picture, the letters or the icon. */
  box?: string
  image?: string
  initials?: string
  icon?: string
  /** The dot, or what is in the `badge` slot. */
  badge?: string
  /** The second of the initials, hidden when the avatar is too small for two. */
  secondInitial?: string
  /** The ripple of an avatar that is a button or a link. */
  ripple?: string
}
/** The ripple's own parts: `rippleWave`. */
& PrefixedSlots<'ripple', RippleSlots>

/** Settings a group hands to everything in it. */
export interface AvatarLookProps {
  /** Emphasis, when there is no picture. `outlined` draws a line around a picture too. @default 'tonal' */
  variant?: AvatarVariant
  /** Accent family, or `neutral` for grey. `auto` gives every name a colour of its own, `inherit` takes that of the text around it. @default 'neutral' */
  color?: AvatarColor
  /** `xs` 20px, `sm` 24px, `md` 32px, `lg` 40px, `xl` 56px, or a number (`72` is `4.5rem`). @default 'md' */
  size?: AvatarSize | number
  /** Size of the letters and the icon: a number (`12` is `0.75rem`) or any CSS length. Follows `size` when not set. */
  fontSize?: number | string
  /** Corner size, from the theme's shape scale. A circle when not set, also in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

/** Who or what it stands for. */
export interface AvatarContentProps {
  /** Address of the picture. The initials take its place when it cannot be loaded. */
  src?: string | null
  /** The native `srcset`, for sharper pictures on better screens. */
  srcset?: string
  /** Whose it is. Read by screen readers, and the initials and the `auto` colour come from it. */
  name?: string | null
  /** What screen readers read instead of `name`. Leave it empty (`alt=""`) when the name is next to it. */
  alt?: string
  /** Letters to show instead of those from `name`. */
  initials?: string
  /** Material Symbols name, shown when there is no picture and no name. @default 'person' */
  icon?: string
  /** Colour of a dot at the corner, such as `success` for someone who is online. */
  status?: LabelColor
  /** What the dot means, for screen readers. */
  statusLabel?: string
  /** Makes it a link. Goes through the app's router. */
  to?: string | object
  /** Makes it a link. */
  href?: string
}

export interface AvatarProps extends AvatarLookProps, AvatarContentProps {
  /** Element or component to render when it can be pressed, such as `button`. */
  as?: string | object
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AvatarSlots
}

/** An avatar as data: one entry of a group's `avatars`. Extra fields are passed on to the slots. */
export interface AvatarData extends AvatarContentProps {
  /** Tells people with the same name and picture apart. */
  value?: string | number
  variant?: AvatarVariant
  color?: AvatarColor
  [key: string]: unknown
}

/** How far avatars in a group lie over each other. */
export type AvatarOverlap = 'none' | 'sm' | 'md' | 'lg'

export type AvatarGroupSlots = {
  root?: string
  /** The `+3` in the avatar that says how many more there are. */
  count?: string
  /** The list of the rest, in the popover. */
  list?: string
  /** One of the rest: its avatar and name. */
  listItem?: string
  /** The name of one of the rest. */
  name?: string
  /** How many more there are beyond those in the list. */
  rest?: string
}
/** Every avatar in it, and the avatars in the popover: `avatarBox`, `avatarImage`. */
& PrefixedSlots<'avatar', AvatarSlots>
/** The avatar that says how many more there are: `more` is its root, `moreBox` its shape. */
& PrefixedSlots<'more', AvatarSlots>
/** The popover with the rest: `popover` is its panel. */
& PrefixedSlots<'popover', PopoverSlots>

export interface AvatarGroupProps extends AvatarLookProps {
  /** Who is in it. Or put `MAvatar`s in the default slot. */
  avatars?: AvatarData[]
  /** Show this many of `avatars`, and the rest in a popover behind a `+3`. */
  max?: number
  /** How many there are in all, when `avatars` has only some of them. */
  total?: number
  /** Read after the number of hidden avatars. @default 'more' */
  moreLabel?: string
  /** How far they lie over each other. `none` puts them side by side. @default 'md' */
  overlap?: AvatarOverlap
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part of the group. Set the parts of every avatar through the provider's `defaults`. */
  ui?: AvatarGroupSlots
}

const CONTENT: (keyof AvatarData & string)[] = [
  'src',
  'srcset',
  'name',
  'alt',
  'initials',
  'icon',
  'status',
  'statusLabel',
  'to',
  'href',
  'variant',
  'color',
]

/** The props in an entry, without the fields that are the app's. */
export function avatarProps(data: AvatarData): AvatarProps {
  return Object.fromEntries(CONTENT.flatMap(key => data[key] === undefined
    ? []
    : [
        [key, data[key]],
      ]))
}

/**
 * For the `avatar` prop of tags, chips and rows: the address of a picture or an entry.
 * Their text is beside it, so it gives the initials and nothing is read twice.
 * The size is set, so that an app's defaults do not decide it; their classes do.
 */
export function partAvatarProps(avatar: string | AvatarData, name: string | undefined): AvatarProps {
  return {
    name,
    alt: '',
    // Readable on whatever they are filled with.
    color: 'inherit',
    ...typeof avatar === 'string'
      ? { src: avatar }
      : avatarProps(avatar),
    // It is in something that can be pressed.
    to: undefined,
    href: undefined,
    size: 'md',
    fontSize: 'initial',
  }
}
