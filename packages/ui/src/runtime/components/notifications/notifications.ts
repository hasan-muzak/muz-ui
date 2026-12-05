import type { AccentFamily } from '../../color/roles'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { AvatarData } from '../avatar/avatar'
import type { ButtonVariant } from '../button/button'

/** Named parts that accept extra classes through the `ui` prop. */
export interface NotificationsSlots {
  /** The box: in the popover, or on the page with `inline`. */
  root?: string
  /** The bell that opens it. */
  trigger?: string
  header?: string
  title?: string
  /** Buttons at the end of the header. */
  actions?: string
  tabs?: string
  /** What scrolls: the notifications, or one of them. */
  body?: string
  /** One notification in the list. */
  item?: string
  /** Its icon or picture. */
  leading?: string
  meta?: string
  itemTitle?: string
  description?: string
  /** The mark of one that is not read. */
  dot?: string
  footer?: string
  empty?: string
  /** One notification, opened. */
  detail?: string
  detailTitle?: string
  detailBody?: string
  detailActions?: string
}

/** A button of a notification, shown when it is opened. */
export interface NotificationAction {
  label: string
  /** What it stands for in `@action`. */
  value?: string | number
  icon?: string
  /** @default 'tonal' for the first, then 'text' */
  variant?: ButtonVariant
  href?: string
  to?: string | object
}

export interface NotificationItem {
  /** Tells it apart from the others, also in `@read`. */
  id: string | number
  title: string
  /** A line or two below the title in the list. */
  description?: string
  /** All of it, when it is opened. The description when not set. Line breaks are kept. */
  body?: string
  /** Where it comes from, above the title, such as `Billing`. */
  category?: string
  /** When: a date or a timestamp is written as how long ago, text as it is. */
  time?: Date | number | string
  /** Material Symbols icon name, in a circle of `color`. */
  icon?: string
  /** A picture or initials in place of the icon, such as who wrote it. */
  avatar?: string | AvatarData
  /** Of the circle behind the icon. @default 'primary' */
  color?: LabelColor
  /** Not read yet. */
  unread?: boolean
  /** Buttons when it is opened, such as `Review` or `Dismiss`. */
  actions?: NotificationAction[]
  [key: string]: unknown
}

export interface NotificationsProps {
  /** Newest first. Can be missing while they are on their way. */
  items?: NotificationItem[] | null
  /** The box on the page, without the bell and the popover: in a drawer or a page. */
  inline?: boolean
  /** Heading of the box. @default 'Notifications' */
  title?: string
  /** `All` and `Unread` above the list. @default true */
  tabs?: boolean
  /** A notification opens in the box, with a button back. Without it only `@select` is sent. @default true */
  detail?: boolean
  /** Of the box: a number or any CSS length. @default '26rem' */
  width?: number | string
  /** Most the box is tall: a number or any CSS length. @default '34rem' */
  height?: number | string
  /** Accent family of what is not read, and of the circles without a `color`. @default 'primary' */
  color?: AccentFamily
  /** New ones are on their way. What is there stays. */
  loading?: boolean
  /** Rows of skeletons while loading without notifications. @default 3 */
  placeholderRows?: number
  /** The moment to count from, so the server can write the times too. The clock in the browser when not set. */
  now?: Date | number
  /** Of the bell, for screen readers. @default 'Notifications' */
  label?: string
  /** @default 'All' */
  allLabel?: string
  /** @default 'Unread' */
  unreadLabel?: string
  /** Of the button that marks all as read. Empty to leave it out. @default 'Mark all as read' */
  markAllLabel?: string
  /** Of the button back to the list. @default 'Back' */
  backLabel?: string
  /** Shown without notifications. @default 'No notifications yet' */
  emptyText?: string
  /** Shown without unread ones in `Unread`. @default 'You are all caught up' */
  caughtUpText?: string
  /** Below the last one. Empty to leave it out. @default 'No more notifications' */
  endText?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: NotificationsSlots
}
