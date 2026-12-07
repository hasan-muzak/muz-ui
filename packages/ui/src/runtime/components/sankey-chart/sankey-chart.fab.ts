import { tv } from '../../utils/tv'
import { sankeyChartNormal } from './sankey-chart.normal'

/** Fab sankey chart: the made-up drawing in fabkit's subdued fill (10% white). */
export const sankeyChartFab = tv({
  extend: sankeyChartNormal,
  slots: {
    ghost: 'fill-on-surface/10',
  },
})
