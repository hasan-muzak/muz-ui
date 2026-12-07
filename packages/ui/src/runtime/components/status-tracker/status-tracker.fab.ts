import { tv } from '../../utils/tv'
import { statusTrackerNormal } from './status-tracker.normal'

/** Fab status tracker: bars with 4px corners, empty days on the 10 % neutral fill. */
export const statusTrackerFab = tv({
  extend: statusTrackerNormal,
  slots: {
    bar: 'rounded-xs transition-opacity motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    ghost: 'rounded-xs bg-on-surface/10',
    skeleton: 'rounded-xs',
  },
})
