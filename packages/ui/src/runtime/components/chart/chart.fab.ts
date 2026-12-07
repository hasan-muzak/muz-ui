import { CHART_PARTS } from '../../utils/chart-parts'
import { tv } from '../../utils/tv'
import { chartNormal } from './chart.normal'

/**
 * Fab chart. fabkit has no charts, so this follows its language: solid hairlines at 10% white
 * (border-subdued), the tooltip on the blurred material of its menus (material-300, border-subdued,
 * 10px corners), a 4px corner on bars and fabkit's palette as the series (in `fab.css`).
 */
export const chartFab = tv({
  extend: chartNormal,
  slots: {
    tooltip: [CHART_PARTS.tooltip, 'rounded-lg border border-outline-variant bg-surface-container-highest/70 px-3 py-2 tracking-[0.02em] shadow-elevation-3 backdrop-blur-[2.34rem]'],
    bar: [CHART_PARTS.bar, '[--mz-bar-radius:var(--mz-shape-xs)]'],
    grid: `${CHART_PARTS.grid} border-solid border-on-surface/10`,
    legendItem: 'rounded-sm hover:text-on-surface',
    legendValue: 'font-medium',
  },
})
