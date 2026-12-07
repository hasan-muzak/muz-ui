import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonProps, ButtonSlots } from '../button/button'
import type { RippleSlots } from '../ripple/ripple'
import type { SnackbarQueue } from './queue'

export type SnackbarVariant = 'inverse' | 'elevated' | 'tonal' | 'filled'
export type SnackbarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type SnackbarPosition = 'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'
/** `timeout`: its time was up. `dismiss`: the close button, Escape or a swipe. `action`: an action was pressed. `close`: the app closed it. */
export type SnackbarCloseReason = 'timeout' | 'dismiss' | 'action' | 'close'

/** Named parts of the snackbar that accept extra classes through the `ui` prop. */
export type SnackbarSlots = {
  /** The snackbar itself: its box, colour and corners. */
  root?: string
  /** The box around the icon, or the spinner while `loading`. */
  icon?: string
  /** The icon itself, in `icon`. */
  iconSymbol?: string
  /** The element around the text and the actions. */
  body?: string
  /** Title and description together. */
  content?: string
  title?: string
  description?: string
  /** The row of buttons. */
  actions?: string
  /** The close button at the end. */
  close?: string
  /** The icon of the close button. */
  closeIcon?: string
}
/** Its buttons from `actions`: `action`, `actionLabel`, `actionIcon`… */
& PrefixedSlots<'action', ButtonSlots>
/** The spinner while `loading`: `spinner`, `spinnerArc`, `spinnerTrack`. */
& PrefixedSlots<'spinner', SpinnerSlots>
/** The press feedback of the close button: `closeRipple`, `closeRippleWave`. */
& PrefixedSlots<'closeRipple', RippleSlots>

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
export type SnackbarHostSlots = {
  /** The column or row of snackbars at the edge of the screen. */
  root?: string
  /** Around everything, so screen readers hear it in a modal dialog too. It does not draw a box. */
  live?: string
  /** The element around one snackbar. Its width is set here. */
  item?: string
  /** Inside the item: what moves while it is swiped away, and its focus ring. */
  swipe?: string
}
/** Every snackbar it shows: `snackbar`, `snackbarTitle`, `snackbarAction`… */
& PrefixedSlots<'snackbar', SnackbarSlots>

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
