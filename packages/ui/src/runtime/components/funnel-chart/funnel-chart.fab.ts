import { tv } from '../../utils/tv'
import { funnelChartNormal } from './funnel-chart.normal'

/**
 * Fab funnel chart. Bars take fabkit's 4px corner, what dropped out is a faint tint of the
 * series, and the made-up steps behind an empty chart are its subdued fill (10% white).
 */
export const funnelChartFab = tv({
  extend: funnelChartNormal,
  slots: {
    value: 'font-medium',
    ghostBar: 'bg-on-surface/10',
  },
})
