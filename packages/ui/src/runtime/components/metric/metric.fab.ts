import { tv } from '../../utils/tv'
import { metricNormal } from './metric.normal'

/**
 * Fab metric. The value is set as fabkit's headings are: tighter (−0.025em) and semibold, with
 * tabular figures. The note of an empty metric is a fabkit badge: a subtle fill, no line.
 */
export const metricFab = tv({
  extend: metricNormal,
  slots: {
    value: 'font-semibold tracking-[-0.025em] tabular-nums',
    unit: 'tracking-normal',
    change: 'tracking-[0.02em]',
    description: 'tracking-[0.02em]',
    empty: 'rounded-pill border-0 bg-on-surface/15 px-2.5 py-0.5 text-xs/5 font-medium tracking-[0.03em] text-on-surface',
  },
})
