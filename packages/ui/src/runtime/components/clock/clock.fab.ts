import { tv } from '../../utils/tv'
import { clockNormal } from './clock.normal'

/**
 * Fab clock. Options in the columns are fabkit selection children: an 8px corner, the 15% wash
 * on hover, the accent when chosen. The digits and the dial sit on the 10% fill of a fabkit
 * secondary control; the part being set is the accent at 20% with the accent text.
 */
export const clockFab = tv({
  extend: clockNormal,
  slots: {
    column: 'not-first:border-outline-variant',
    option: [
      'rounded-md transition-colors motion-75 hover:bg-on-surface/15 active:bg-on-surface/10',
      'aria-selected:font-medium aria-selected:hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
      'aria-disabled:text-on-surface/35! aria-disabled:aria-selected:bg-on-surface/15',
    ],
    part: [
      'rounded-md bg-on-surface/10 transition-colors motion-75 hover:bg-on-surface/15',
      'aria-pressed:bg-tone/20 aria-pressed:text-tone',
      'disabled:bg-on-surface/5! disabled:text-on-surface/35!',
    ],
    periods: 'rounded-md border-outline',
    period: 'transition-colors motion-75 not-first:border-outline hover:bg-on-surface/15 aria-pressed:bg-tone/20 aria-pressed:text-tone',
    dial: 'bg-on-surface/10',
  },
})
