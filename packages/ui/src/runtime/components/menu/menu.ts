import type { OverlayCloseEvent } from '../../internal/useOverlay'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ListEntry, ListGroupSlots, ListItemSlots, ListLookProps } from '../list/list'
import type { PopoverAlign, PopoverAnchor, PopoverSide } from '../popover/popover'

/**
 * What asked the menu to close:
 * - `select`: something in it was chosen.
 * - `escape`: the Escape key.
 * - `outside`: a press, or focus moving, outside the menu.
 * - `trigger`: the `trigger` button, pressed again.
 */
export type MenuCloseReason = 'select' | 'escape' | 'outside' | 'trigger'

/** Sent before the menu closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type MenuCloseEvent = OverlayCloseEvent<MenuCloseReason>

/** Named parts of the menu that accept extra classes through the `ui` prop. */
export type MenuSlots = {
  /** The panel, and that of every submenu. */
  root?: string
  /** Above the rows, from the `header` slot. */
  header?: string
  /** The part that scrolls. */
  viewport?: string
  /** Below the rows, from the `footer` slot. */
  footer?: string
}
/** Every row in it: `item`, `itemTitle`, `itemIcon`… */
& PrefixedSlots<'item', ListItemSlots>
/** Every group in it: `group`, `groupLabel`… */
& PrefixedSlots<'group', ListGroupSlots>

export interface MenuProps extends ListLookProps, SurfaceProps {
  /** The rows, when they come from data. Otherwise put `MListItem`s in the default slot. */
  items?: ListEntry[]
  /** Any number can be selected, and `v-model` is a list. */
  multiple?: boolean
  /** Open it at the pointer, on a right click or a long press on what is in the `trigger` slot. */
  context?: boolean
  /** Whether choosing something closes it. A checkbox never does, unless its own `closeOnSelect` says so. @default true */
  closeOnSelect?: boolean
  /** Preferred side. It moves to the opposite one when there is no room. @default 'bottom' */
  side?: PopoverSide
  /** Position along that side. @default 'start' */
  align?: PopoverAlign
  /** Distance to the trigger, in pixels. @default 4 */
  offset?: number
  /** At least as wide as the trigger. */
  matchWidth?: boolean
  /** Place it at this instead of at the trigger. Needed when there is no `trigger` slot. */
  anchor?: PopoverAnchor | null
  /** Block the page while it is open: nothing else can be pressed or scrolled. By default only with `context`. */
  modal?: boolean
  /** Corner size of the menu, from the theme's shape scale. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the menu, not for its submenus. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: MenuSlots
}
