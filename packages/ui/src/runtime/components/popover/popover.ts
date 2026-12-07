import type { ComponentPublicInstance } from 'vue'
import type { AccentFamily } from '../../color/roles'
import type { OverlayCloseEvent } from '../../internal/useOverlay'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { RippleSlots } from '../ripple/ripple'

export type PopoverSide = 'top' | 'right' | 'bottom' | 'left'
export type PopoverAlign = 'start' | 'center' | 'end'
export type PopoverSize = 'auto' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'trigger'

/** An element or component, or anything that can say where it is, such as a text selection's `Range`. */
export type PopoverAnchor = Element | ComponentPublicInstance | { getBoundingClientRect: () => DOMRect }

/**
 * What asked the popover to close:
 * - `escape`: the Escape key.
 * - `outside`: a press, or focus moving, outside the popover.
 * - `trigger`: the `trigger` button, pressed again.
 * - `button`: the built-in close button.
 * - `action`: the `close` function given to a slot.
 */
export type PopoverCloseReason = 'escape' | 'outside' | 'trigger' | 'button' | 'action'

/** Sent before the popover closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type PopoverCloseEvent = OverlayCloseEvent<PopoverCloseReason>

/** Named parts of the popover that accept extra classes through the `ui` prop. */
export type PopoverSlots = {
  /** The popover itself: its box, colour, corners and width. */
  root?: string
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
  /** The point towards what opened it, with `arrow`. */
  arrow?: string
}
/** The press feedback of the close button: `closeRipple`, `closeRippleWave`. */
& PrefixedSlots<'closeRipple', RippleSlots>

export interface PopoverProps extends SurfaceProps {
  /** Headline. It also names the popover for screen readers; without one its trigger does. */
  title?: string
  /** Supporting text under the title. Use the default slot for other content. */
  description?: string
  /** Material Symbols name, beside the title. */
  icon?: string
  /** Accent family of the icon. @default 'primary' */
  color?: AccentFamily
  /** Preferred side. It moves to the opposite one when there is no room. @default 'bottom' */
  side?: PopoverSide
  /** Position along that side. @default 'center' */
  align?: PopoverAlign
  /** Distance to the trigger, in pixels. @default 6 */
  offset?: number
  /** Show an arrow pointing at the trigger. */
  arrow?: boolean
  /** Place it at this instead of at the trigger. Needed when there is no `trigger` slot. */
  anchor?: PopoverAnchor | null
  /** Width: `xs` 176px, `sm` 224px, `md` 320px, `lg` 448px, `xl` 576px, or as wide as the trigger. `auto` follows the content, up to 320px. @default 'auto' */
  size?: PopoverSize
  /** Keep focus inside, stop the page from scrolling and make it unusable until the popover closes. */
  modal?: boolean
  /** Let Escape and a press outside close the popover. @default true */
  dismissible?: boolean
  /** Show a close button in the corner. */
  closable?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the popover. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: PopoverSlots
}
