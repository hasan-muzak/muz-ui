import type { AccentFamily } from '../../color/roles'
import type { OverlayCloseEvent } from '../../internal/useOverlay'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { RippleSlots } from '../ripple/ripple'

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom'
export type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'

/**
 * What asked the drawer to close:
 * - `escape`: the Escape key.
 * - `outside`: a press outside the drawer.
 * - `swipe`: dragged towards its edge.
 * - `button`: the built-in close button.
 * - `action`: the `close` function given to a slot.
 * - `trigger`: the `trigger` button, pressed again beside an open non-modal drawer.
 */
export type DrawerCloseReason = 'escape' | 'outside' | 'swipe' | 'button' | 'action' | 'trigger'

/** Sent before the drawer closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type DrawerCloseEvent = OverlayCloseEvent<DrawerCloseReason>

/** Named parts of the drawer that accept extra classes through the `ui` prop. */
export type DrawerSlots = {
  /** The faded, blurred page behind it, when it is modal. */
  overlay?: string
  /** The drawer itself: its box, colour, corners and size. */
  root?: string
  /** The grip to drag it by, at the top of a bottom drawer. */
  handle?: string
  /** All but the grip: what a drag starts in. */
  content?: string
  /** Everything in the box: header, body and actions, one above the other. */
  inner?: string
  /** Icon, title and description together. */
  header?: string
  /** The box around the icon. */
  icon?: string
  /** The icon itself, in `icon`. */
  iconSymbol?: string
  /** Title and description together. */
  text?: string
  title?: string
  description?: string
  /** What scrolls: the default slot. */
  body?: string
  /** The row of buttons at the bottom. */
  actions?: string
  /** The close button in the corner. */
  close?: string
  /** The icon of the close button. */
  closeIcon?: string
}
/** The press feedback of the close button: `closeRipple`, `closeRippleWave`. */
& PrefixedSlots<'closeRipple', RippleSlots>

export interface DrawerProps extends SurfaceProps {
  /** Headline. It also names the drawer for screen readers, so always set it; `:ui="{ header: 'sr-only' }"` hides it. */
  title?: string
  /** Supporting text under the title. Use the default slot for other content. */
  description?: string
  /** Material Symbols name, beside the title. */
  icon?: string
  /** Accent family of the icon. @default 'primary' */
  color?: AccentFamily
  /** Edge of the screen it comes from. @default 'right' */
  side?: DrawerSide
  /**
   * Maximum width of a left or right drawer: `xs` 256px, `sm` 320px, `md` 400px, `lg` 560px, `xl` 800px. A top or bottom
   * drawer is as tall as its content, up to 85% of the screen. `full` fills the screen in both cases. @default 'md'
   */
  size?: DrawerSize
  /** Float with a gap to the edges of the screen, every corner rounded. */
  inset?: boolean
  /** With `false` the page stays visible and usable next to the drawer, which then only closes by Escape, a swipe or a button. @default true */
  modal?: boolean
  /** Let Escape, a swipe and a press outside close the drawer. @default true */
  dismissible?: boolean
  /** Show the bar to drag the drawer by. By default on a `bottom` drawer that is `dismissible`. */
  handle?: boolean
  /** Show a close button in the corner. By default only when there are no `actions`, so there is always a visible way out. */
  closable?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the drawer's panel. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DrawerSlots
}
