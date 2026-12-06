import type { AccentFamily } from '../../color/roles'
import type { OverlayCloseEvent } from '../../internal/useOverlay'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

export type DialogSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type DialogPosition = 'center' | 'top'

/**
 * What asked the dialog to close:
 * - `escape`: the Escape key.
 * - `outside`: a press outside the dialog.
 * - `button`: the built-in close button.
 * - `action`: the `close` function given to a slot.
 */
export type DialogCloseReason = 'escape' | 'outside' | 'button' | 'action'

/** Sent before the dialog closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type DialogCloseEvent = OverlayCloseEvent<DialogCloseReason>

/** Named parts of the dialog that accept extra classes through the `ui` prop. */
export interface DialogSlots {
  overlay?: string
  root?: string
  inner?: string
  header?: string
  icon?: string
  text?: string
  title?: string
  description?: string
  body?: string
  actions?: string
  close?: string
}

export interface DialogProps extends SurfaceProps {
  /** Headline. It also names the dialog for screen readers, so always set it; `:ui="{ header: 'sr-only' }"` hides it. */
  title?: string
  /** Supporting text under the title. Use the default slot for other content. */
  description?: string
  /** Material Symbols name. Centred above the title in Material, beside it in Normal. */
  icon?: string
  /** Accent family of the icon. @default 'primary' */
  color?: AccentFamily
  /** Maximum width: `xs` 320px, `sm` 384px, `md` 480px, `lg` 640px, `xl` 896px. @default 'md' */
  size?: DialogSize
  /** `top` keeps the upper edge still while the content changes height. @default 'center' */
  position?: DialogPosition
  /** Fill the screen: always, or with `'mobile'` only below 640px. */
  fullscreen?: boolean | 'mobile'
  /** Let Escape and a press outside close the dialog. @default true */
  dismissible?: boolean
  /** Show a close button in the corner. By default only when there are no `actions`, so there is always a visible way out. */
  closable?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the dialog's panel. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DialogSlots
}
