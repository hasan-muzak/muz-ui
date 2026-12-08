import { tv } from '../../utils/tv'
import { ganttChartNormal } from './gantt-chart.normal'

/** Fab gantt chart: rules in Fab's 10% white, and its tighter title. */
export const ganttChartFab = tv({
  extend: ganttChartNormal,
  slots: {
    corner: 'border-on-surface/10',
    scale: 'border-on-surface/10',
    period: 'border-on-surface/10',
    loadingCorner: 'border-on-surface/10',
    loadingScale: 'border-on-surface/10',
    emptyText: 'tracking-tight',
  },
})
