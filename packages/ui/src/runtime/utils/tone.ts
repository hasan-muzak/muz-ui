import type { AccentFamily } from '../color/roles'

/**
 * `color` prop → tone utility. Written out in full so Tailwind's scanner
 * finds every class name.
 */
export const TONE_CLASS: Record<AccentFamily, string> = {
  primary: 'tone-primary',
  secondary: 'tone-secondary',
  tertiary: 'tone-tertiary',
  error: 'tone-error',
  success: 'tone-success',
  warning: 'tone-warning',
  info: 'tone-info',
}
