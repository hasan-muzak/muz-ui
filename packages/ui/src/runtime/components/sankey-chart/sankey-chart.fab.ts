import { tv } from '../../utils/tv'
import { sankeyChartNormal } from './sankey-chart.normal'

/** Fab sankey chart: as Normal's, with Fab's tighter title. */
export const sankeyChartFab = tv({
  extend: sankeyChartNormal,
  slots: {
    emptyText: 'tracking-tight',
  },
})
