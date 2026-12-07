import { tv } from '../../utils/tv'
import { progressCircleNormal } from './progress-circle.normal'

/** Fab progress circle: the ring on the 15 % neutral fill instead of a tint of the accent. */
export const progressCircleFab = tv({
  extend: progressCircleNormal,
  slots: {
    track: 'stroke-on-surface opacity-15',
  },
})
