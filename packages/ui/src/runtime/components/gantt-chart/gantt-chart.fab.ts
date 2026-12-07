import { tv } from '../../utils/tv'
import { ganttChartNormal } from './gantt-chart.normal'

/** Fab gantt chart: rules in Fab's 10% white, and made-up bars in its subdued fill. */
export const ganttChartFab = tv({
  extend: ganttChartNormal,
  slots: {
    corner: 'border-on-surface/10',
    scale: 'border-on-surface/10',
    period: 'border-on-surface/10',
    ghost: 'bg-on-surface/10',
  },
})
