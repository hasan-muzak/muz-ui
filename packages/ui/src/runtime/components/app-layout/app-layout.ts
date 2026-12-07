import type { LayoutBreakpoint } from '../../utils/layout'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AppBarSlots } from '../app-bar/app-bar'
import type { DrawerSlots } from '../drawer/drawer'

export type AppLayoutVariant = 'bordered' | 'inset' | 'plain'
export type AppLayoutHeaderWidth = 'content' | 'full'
export type { LayoutBreakpoint }

/** Named parts that accept extra classes through the `ui` prop. */
export type AppLayoutSlots = {
  root?: string
  /** The link to the content for the keyboard, seen only when it has focus. */
  skip?: string
  /** The navigation and the column beside it. */
  frame?: string
  /** Where the navigation is on a wide screen. */
  navigation?: string
  /** The header, the content and the footer beside the navigation. */
  column?: string
  /** The header and the content: a pane of its own with `inset`. */
  pane?: string
  /** Around the `header` slot, or the app bar it has without one. */
  header?: string
  /** What scrolls. */
  main?: string
  /** Around the `footer` slot. */
  footer?: string
}
& PrefixedSlots<'appBar', AppBarSlots>
& PrefixedSlots<'drawer', DrawerSlots>

export interface AppLayoutProps {
  /**
   * How the parts are told apart. `bordered` puts lines between them on one surface; `inset`
   * puts the header and the content in a pane, raised from the window the navigation is on;
   * `plain` has neither. @default 'bordered'
   */
  variant?: AppLayoutVariant
  /** `content` puts the header above the content, beside the navigation; `full` above both. @default 'content' */
  headerWidth?: AppLayoutHeaderWidth
  /** Under this width of the layout the navigation is a drawer, opened from a menu button: 768, 1024 or 1280px. @default 'lg' */
  breakpoint?: LayoutBreakpoint
  /** Keep whether the navigation is folded for the next visit. `true` keeps it as `mz-layout`, a text under that name, for apps with several layouts. */
  persist?: boolean | string
  /** Of the bar on a small screen without a `header`. */
  title?: string
  /** Of the drawer, for screen readers. @default 'Navigation' */
  navigationLabel?: string
  /** Of the button that opens the drawer. @default 'Open navigation' */
  menuLabel?: string
  /** Of the link to the content, which is the first thing a keyboard reaches. @default 'Skip to content' */
  skipLabel?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AppLayoutSlots
}
