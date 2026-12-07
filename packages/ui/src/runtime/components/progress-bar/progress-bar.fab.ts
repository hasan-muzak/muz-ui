import { tv } from '../../utils/tv'
import { progressBarNormal } from './progress-bar.normal'

/**
 * Fab progress bar, after fabkit's slider track: a round track on the 15 % neutral fill with
 * the accent over it, label in medium weight and the value in the secondary text.
 */
export const progressBarFab = tv({
  extend: progressBarNormal,
  slots: {
    label: 'tracking-[0.01em]',
    track: 'bg-on-surface/15',
    buffer: 'bg-on-surface/25',
  },
  variants: {
    unknown: {
      true: { track: 'bg-on-surface/15' },
    },
  },
})
