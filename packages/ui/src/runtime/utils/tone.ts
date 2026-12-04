import type { AccentFamily } from '../color/roles'

/** What the `color` prop of a label accepts. `neutral` is grey, for a colour that should not mean anything. */
export type LabelColor = AccentFamily | 'neutral'

/**
 * `color` prop → tone utility. Written out in full so Tailwind's scanner
 * finds every class name.
 */
export const TONE_CLASS: Record<LabelColor, string> = {
  primary: 'tone-primary',
  secondary: 'tone-secondary',
  tertiary: 'tone-tertiary',
  error: 'tone-error',
  success: 'tone-success',
  warning: 'tone-warning',
  info: 'tone-info',
  neutral: 'tone-neutral',
}
