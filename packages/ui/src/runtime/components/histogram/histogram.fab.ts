import { tv } from '../../utils/tv'
import { histogramNormal } from './histogram.normal'

/**
 * Fab histogram. Hairlines at fabkit's subdued 10%, flags and labels on its elevated surface with
 * a subdued line and 6px corners, and the grip as its scrollbar thumb (15% white, 35% on hover).
 */
export const histogramFab = tv({
  extend: histogramNormal,
  slots: {
    grid: 'border-on-surface/10',
    rest: 'border-outline-variant bg-on-surface/5',
    handleLabel: 'rounded-sm bg-surface-container',
    markerFlag: 'rounded-sm border-outline-variant bg-surface-container',
    marker: 'bg-on-surface/10',
    ghost: 'bg-on-surface/10',
    gripBar: 'bg-on-surface/15 group-hover:bg-on-surface/35',
  },
})
