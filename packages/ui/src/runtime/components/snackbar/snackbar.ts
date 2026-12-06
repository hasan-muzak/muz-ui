import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { ButtonProps } from '../button/button'
import type { SnackbarQueue } from './queue'

export type SnackbarVariant = 'inverse' | 'elevated' | 'tonal' | 'filled'
export type SnackbarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type SnackbarPosition = 'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'
/** `timeout`: its time was up. `dismiss`: the close button, Escape or a swipe. `action`: an action was pressed. `close`: the app closed it. */
export type SnackbarCloseReason = 'timeout' | 'dismiss' | 'action' | 'close'

/** Named parts of the snackbar that accept extra classes through the `ui` prop. */
export interface SnackbarSlots {
  root?: string
  icon?: string
  /** The element around the text and the actions. */
  body?: string
  content?: string
  title?: string
  description?: string
  actions?: string
  close?: string
}

/** A button. Takes the props of `MButton` too. */
export interface SnackbarAction extends Omit<ButtonProps, 'class' | 'ui'> {
  label: string
  /** The snackbar closes after it, unless you call `event.preventDefault()`. */
  onClick?: (event: MouseEvent) => void
}

export interface SnackbarProps extends SurfaceProps {
  /** `inverse` stands out from the page, `elevated` looks like it. `tonal` and `filled` are in the colour. @default 'inverse' */
  variant?: SnackbarVariant
  /** Accent family, for a message with a status. Also selects the icon. */
  color?: AccentFamily
  /** `xs` and `sm` use 12px text, `md` and `lg` 14px, `xl` 16px. One line is about 28px (`xs`), 32, 40, 48 or 64px (`xl`) tall; its buttons are the `MButton` size that fits. @default 'md' */
  size?: SnackbarSize
  /** What happened, in a few words. */
  title?: string
  /** A second line. */
  description?: string
  /** Material Symbols name. Chosen from `color` for a status; `false` removes the icon. */
  icon?: string | false
  /** Shows a spinner in place of the icon. From the queue, it then stays until you update it. */
  loading?: boolean
  /** A button, or several: `{ label: 'Undo', onClick: restore }`. */
  action?: SnackbarAction | SnackbarAction[]
  /** Shows a close button. */
  closable?: boolean
  /** Accessible name of the close button. @default 'Dismiss' */
  closeLabel?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SnackbarSlots
}

/** Named parts of the host that accept extra classes through the `ui` prop. */
export interface SnackbarHostSlots {
  root?: string
  /** The element around one snackbar. Its width is set here. */
  item?: string
}

export interface SnackbarHostProps {
  /** Edge of the screen, or corner. On a phone, snackbars are as wide as the screen. @default 'bottom' */
  position?: SnackbarPosition
  /** How many are shown at once. The others wait for their turn. @default 3 */
  max?: number
  /** How long each one stays, in milliseconds. Twice as long when it has an action. @default 5000 */
  duration?: number
  /** Where the snackbars come from, when it is not `useSnackbar()`. */
  queue?: SnackbarQueue
  /** Accessible name of the region on the page that holds them. The key that moves focus there is added. @default 'Notifications' */
  label?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SnackbarHostSlots
}
