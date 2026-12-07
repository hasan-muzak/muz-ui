import { tv } from '../../utils/tv'
import { cohortTableNormal } from './cohort-table.normal'

/**
 * Fab cohort table. Tiles keep fabkit's 4px corner, the means sit on its subdued fill (10% white)
 * and the column that is pointed at on its faint one (5%).
 */
export const cohortTableFab = tv({
  extend: cohortTableNormal,
  slots: {
    summary: 'bg-on-surface/10',
    col: 'data-active:bg-on-surface/5',
    ghost: 'bg-on-surface/10',
    legend: 'tracking-[0.03em]',
  },
})
