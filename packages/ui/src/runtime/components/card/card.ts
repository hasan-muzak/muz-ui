import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { RippleSlots } from '../ripple/ripple'
import type { TooltipSlots } from '../tooltip/tooltip'

export type CardVariant = 'outlined' | 'elevated' | 'filled' | 'tonal'
export type CardLayout = 'plain' | 'layered' | 'outside'
export type CardTitleVariant = 'title' | 'label'
export type CardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type CardMediaPlacement = 'top' | 'bottom' | 'start' | 'end'
export type CardHeadingLevel = 2 | 3 | 4 | 5 | 6
/** A width of the screen, as in Tailwind: `sm` from 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem and `2xl` 96rem. `base` is below all. */
export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
/** How many cards are beside each other from a width of the screen on, such as `{ base: 1, sm: 2, lg: 4 }`. */
export type CardGroupColumns = Partial<Record<Breakpoint, number>>

/** Named parts of a card that accept extra classes through the `ui` prop. */
export type CardSlots = {
  root?: string
  /** Inside the box, round as it is, handing its settings down. */
  wrapper?: string
  /** What makes all of it a button or a link, and the header the button of `collapsible`. */
  cover?: string
  /** The line that moves while `loading`. Its parts are `loader…` (`loaderBar`). */
  loader?: string
  media?: string
  /** Everything but the media at a side: the header and what is below it. */
  main?: string
  header?: string
  icon?: string
  /** The glyph inside `icon`, when it comes from the `icon` prop. */
  iconSymbol?: string
  /** The title and the description. */
  text?: string
  title?: string
  /** The button with the `info` icon. Its tooltip is `tooltip` (`tooltipArrow`). */
  info?: string
  /** The glyph inside the `info` button. */
  infoSymbol?: string
  description?: string
  actions?: string
  /** The arrow of `collapsible`. */
  arrow?: string
  /** What `collapsible` opens and closes, and the box inside it. */
  fold?: string
  inner?: string
  /** Around the content. With `layered` and `outside` this is the box. */
  panel?: string
  body?: string
  footer?: string
} & PrefixedSlots<'loader', ProgressBarSlots> & PrefixedSlots<'tooltip', TooltipSlots> & PrefixedSlots<'coverRipple', RippleSlots>

/** Named parts of a section that accept extra classes through the `ui` prop. */
export interface CardSectionSlots {
  root?: string
  header?: string
  title?: string
  /** The title and the description. */
  text?: string
  description?: string
  actions?: string
  body?: string
}

/** Settings a group hands to its cards. */
export interface CardLookProps extends SurfaceProps {
  /** What the box looks like. @default 'outlined' */
  variant?: CardVariant
  /** `layered` puts the header and footer on a tray around the content, `outside` has them without a box. @default 'plain' */
  layout?: CardLayout
  /** `title` is strong, `label` small and quiet, for a card whose content says more than its name. @default 'title', and 'label' with another `layout` than `plain` */
  titleVariant?: CardTitleVariant
  /** Space around the content: 8, 12, 16, 20 or 24px from `xs` to `xl`, and text to go with it. @default 'md' */
  size?: CardSize
  /** Accent family of the `tonal` box, and of an `active` card. @default 'neutral', and 'primary' when `active` */
  color?: LabelColor
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

export interface CardProps extends CardLookProps {
  /** Use the `title` slot for markup. */
  title?: string
  /** Smaller text below the title. */
  description?: string
  /** Material Symbols name before the title. */
  icon?: string
  /** A line below the header and above the footer. */
  divided?: boolean
  /** No space around the content, for a list, a table or a picture that goes from edge to edge. */
  flush?: boolean
  /** A second edge around it, for the one card that stands out on a page. */
  framed?: boolean
  /** Marks it among others: the plan someone has, or the one that is open. */
  active?: boolean
  /** Edge the `media` slot is at. `start` and `end` move above the content where there is no room. @default 'top' */
  mediaPlacement?: CardMediaPlacement
  /** At `start` and `end`: how wide the media is. A number or any CSS length, also `70%`. @default 160 */
  mediaWidth?: number | string
  /** The header opens and closes it. */
  collapsible?: boolean
  /** Shows that something is on its way, such as newer numbers. What is in it stays. */
  loading?: boolean
  /** Read while it is `loading`. @default 'Loading' */
  loadingLabel?: string
  /** Makes all of it a button, for `@click`. Buttons and links inside go on working. */
  pressable?: boolean
  /** Makes all of it a link of the app's router, through `RouterLink`. */
  to?: string | object
  /** Makes all of it a link. */
  href?: string
  /** It can not be pressed, and looks like it. */
  disabled?: boolean
  /** Text of a tooltip on an icon after the title, to say what it means or how it is counted. */
  info?: string
  /** Name of the `info` button. @default 'About this' */
  infoLabel?: string
  /** Level of the heading. Match it to the page's outline. @default 3 */
  headingLevel?: CardHeadingLevel
  /** Element to render, such as `article` or `li`. @default 'div' */
  as?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CardSlots
}

export interface CardSectionProps {
  /** Use the `title` slot for markup. */
  title?: string
  /** Smaller text below the title. */
  description?: string
  /** No space around the content. */
  flush?: boolean
  /** Level of the heading. @default 4 */
  headingLevel?: CardHeadingLevel
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CardSectionSlots
}

export interface CardGroupProps extends CardLookProps {
  /** Narrowest a card gets before there are fewer beside each other: a number (`240` is `15rem`) or any CSS length. @default 240 */
  minWidth?: number | string
  /** Cards beside each other at most, as many as fit with `minWidth`. Or exactly how many from a width of the screen on: `{ base: 1, sm: 2, lg: 4 }`. */
  columns?: number | CardGroupColumns
  /** Space between the cards: a number or any CSS length. @default 12 */
  gap?: number | string
  /** One box for all of them, with lines in between. */
  joined?: boolean
  /** Element to render, such as `ul`. @default 'div' */
  as?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
}
