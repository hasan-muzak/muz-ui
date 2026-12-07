import type { AccentFamily } from '../../color/roles'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { BadgeSlots } from '../badge/badge'
import type { ButtonSlots, ButtonVariant } from '../button/button'
import type { PopoverSlots } from '../popover/popover'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TabSlots, TabsSlots } from '../tabs/tabs'

/** Named parts that accept extra classes through the `ui` prop. */
export type NotificationsSlots = {
  /** The box: in the popover, or on the page with `inline`. Its width and height are set here. */
  root?: string
  /** Around the bell and its badge. */
  trigger?: string
  /** The number of unread ones beside the bell. */
  triggerBadge?: string
  header?: string
  /** The button back to the list, in an opened one. */
  back?: string
  title?: string
  /** Buttons at the end of the header. */
  actions?: string
  /** The tabs, All and Unread. */
  tabs?: string
  /** The row of the tabs. */
  tabsList?: string
  /** Where the tabs keep the button that marks all as read. */
  tabsActions?: string
  /** The line that runs while more are loading. */
  progress?: string
  /** What scrolls: the notifications, or one of them. */
  body?: string
  /** The list of notifications. */
  list?: string
  /** One notification in the list. */
  item?: string
  /** Its icon in a circle. */
  leading?: string
  /** The icon itself, in `leading`. */
  leadingSymbol?: string
  /** Its picture, instead of the icon. */
  avatar?: string
  /** Its text: meta, title and description. */
  text?: string
  /** Category and time, above the title. */
  meta?: string
  category?: string
  time?: string
  itemTitle?: string
  description?: string
  /** The mark of one that is not read. */
  dot?: string
  footer?: string
  empty?: string
  /** The icon above the message when there is nothing. */
  emptySymbol?: string
  /** One row of the placeholder while it loads. */
  skeleton?: string
  /** The circle of a placeholder row. */
  skeletonAvatar?: string
  /** The lines of a placeholder row, together. */
  skeletonLines?: string
  /** Its first, short line. */
  skeletonMeta?: string
  /** Its second line. */
  skeletonTitle?: string
  /** Its last, full line. */
  skeletonText?: string
  /** One notification, opened. */
  detail?: string
  /** Its picture and time, at the top. */
  detailHead?: string
  detailTitle?: string
  detailBody?: string
  detailActions?: string
  /** The popover around the box, when it is not `inline`. */
  popover?: string
  /** The popover's body, around the box. */
  popoverBody?: string
  /** Every tab. Its other parts go under `tab` too: `tabLabel`, `tabBadge`… */
  tab?: string
}
/** The bell: `bell`, `bellIcon`… */
& PrefixedSlots<'bell', ButtonSlots>
/** The parts of the badge beside the bell: `triggerBadgeLabel`… */
& PrefixedSlots<'triggerBadge', BadgeSlots>
/** The parts of the button back: `backIcon`… */
& PrefixedSlots<'back', ButtonSlots>
/** The buttons that mark all as read: `markAll`, `markAllLabel`… */
& PrefixedSlots<'markAll', ButtonSlots>
/** The parts of the tabs: `tabsIndicator`, `tabsHeader`… */
& PrefixedSlots<'tabs', TabsSlots>
/** Each tab: `tab`, `tabLabel`, `tabBadge`… */
& PrefixedSlots<'tab', TabSlots>
/** The parts of the placeholder shapes while loading: `skeletonTitleBar`… */
& PrefixedSlots<'skeletonAvatar', SkeletonSlots>
& PrefixedSlots<'skeletonMeta', SkeletonSlots>
& PrefixedSlots<'skeletonTitle', SkeletonSlots>
& PrefixedSlots<'skeletonText', SkeletonSlots>
/** The parts of the loading line: `progressBar`, `progressTrack`… */
& PrefixedSlots<'progress', ProgressBarSlots>
/** The parts of a picture: `avatarImage`, `avatarInitials`… */
& PrefixedSlots<'avatar', AvatarSlots>
/** The buttons of an opened one: `detailAction`, `detailActionLabel`… */
& PrefixedSlots<'detailAction', ButtonSlots>
/** The parts of the popover: `popoverInner`, `popoverArrow`… */
& PrefixedSlots<'popover', PopoverSlots>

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
