import { tv } from '../../utils/tv'
import { gaugeNormal } from './gauge.normal'

/** Fab gauge: the arc on the 15 % neutral fill, as Fab's progress ring, and its medium weight. */
export const gaugeFab = tv({
  extend: gaugeNormal,
  slots: {
    track: 'stroke-on-surface/15',
    value: 'font-medium tracking-normal',
  },
})
