import type { IconStyle } from '../../config'
import type { ClassValue } from '../../utils/tv'

/** Named parts of an icon that accept extra classes through the `ui` prop. */
export interface IconSlots {
  /** The glyph. `class` goes here too. */
  root?: string
}

export interface IconProps {
  /** Material Symbols name in snake_case, e.g. `home`, `arrow_forward`. */
  name: string
  /** A number (`24` is `1.5rem`) or any CSS length. Defaults to 1.25em or the parent's `--mz-icon-size`. */
  size?: number | string
  /** Filled glyph. A number between 0 and 1 is allowed for animation. */
  fill?: boolean | number
  /** Stroke weight, 100–700. */
  weight?: number
  /** Thickness fine-tuning, -50–200. */
  grade?: number
  /** Symbol family for this icon only. */
  variant?: IconStyle
  /** Turn animations off (or back on with `false`) for this component. Inherits from the provider. */
  disableAnimation?: boolean
  /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
  label?: string
  /** Extra classes for the glyph. Merged over its own, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: IconSlots
}
