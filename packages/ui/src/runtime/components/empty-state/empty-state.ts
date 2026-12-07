import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarContentProps, AvatarSlots } from '../avatar/avatar'

export type EmptyStateSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** What is in the middle of the picture. */
export type EmptyStateScene = 'icon' | 'list' | 'chart' | 'none'
export type EmptyStateVariant = 'plain' | 'outlined' | 'dashed'

/** One of the small things around the middle: the name of an icon, or someone. */
export type EmptyStateOrbitItem = string | AvatarContentProps

/** Named parts that accept extra classes through the `ui` prop. */
export type EmptyStateSlots = {
  /** Around the picture, the text and the actions. `class` goes here too. */
  root?: string
  /** The picture: rings, what is around them and the scene. */
  art?: string
  /** The rings behind the picture. */
  rings?: string
  /** One of them. */
  ring?: string
  /** A wave that goes out from the middle while `loading`. */
  wave?: string
  /** Where one of the things of `orbit` is. */
  satellite?: string
  /** A person of `orbit`: the avatar. */
  person?: string
  /** The box around an icon of `orbit`. */
  mark?: string
  /** The middle of the picture. */
  scene?: string
  /** The box of the `icon` scene. */
  tile?: string
  /** The rows of the `list` scene together. */
  rows?: string
  /** A row of the `list` scene. */
  row?: string
  /** The round mark at the start of a row. */
  rowDot?: string
  /** The two lines of a row together. */
  rowLines?: string
  /** One line of a row. */
  rowLine?: string
  /** The card of the `chart` scene. */
  chart?: string
  /** The line at the top of the chart, in place of its title. */
  chartTitle?: string
  /** The bars of the chart together. */
  chartBars?: string
  /** A bar of the `chart` scene. */
  bar?: string
  /** The title and the description. */
  text?: string
  /** The heading. */
  title?: string
  /** The text below it. */
  description?: string
  /** The buttons below the text. */
  actions?: string
  /** What is in the default slot, below the actions. */
  footer?: string
} & PrefixedSlots<'person', AvatarSlots>

export interface EmptyStateProps {
  /** What is not there, or what is going on: "No invoices yet", "No files found". */
  title?: string
  /** Why, and what can be done about it. One or two lines. */
  description?: string
  /** Material Symbols icon in the middle of the picture, and in the row that stands out in `list`. @default 'inbox' */
  icon?: string
  /**
   * The middle of the picture: `icon` a box with `icon`, `list` rows of which one stands out,
   * `chart` the bars of a chart. `none` leaves the picture out, with the rings and `orbit`.
   * @default 'icon'
   */
  scene?: EmptyStateScene
  /**
   * Small boxes around the middle, nearest first: names of icons, such as the kinds of a
   * file, or people as `{ name, src }`. Up to eight; those further out are smaller and fainter.
   */
  orbit?: EmptyStateOrbitItem[]
  /** Accent family of what stands out in the scene. `neutral` keeps it in the text's colour. @default 'neutral' */
  color?: LabelColor
  /** `xs` for a small panel or a menu, `sm` for inside a card or a table, `md` for a section, `lg` for a whole page, `xl` for a page with nothing else on it. @default 'md' */
  size?: EmptyStateSize
  /** `outlined` and `dashed` draw a box around it. `dashed` says something can be put there. @default 'plain' */
  variant?: EmptyStateVariant
  /** Still working on it, such as while syncing: waves go out from the middle. */
  loading?: boolean
  /** Makes the title a heading of this level. A paragraph when not set. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: EmptyStateSlots
}
