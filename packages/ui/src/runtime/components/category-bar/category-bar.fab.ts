import { tv } from '../../utils/tv'
import { categoryBarNormal } from './category-bar.normal'

/**
 * Fab category bar. What is left of the whole is fabkit's subdued fill (10% white), and the
 * values in the legend and the tip are medium, as fabkit sets its figures.
 */
export const categoryBarFab = tv({
  extend: categoryBarNormal,
  slots: {
    rest: 'bg-on-surface/10',
    legendItem: 'tracking-[0.02em]',
    legendValue: 'font-medium',
    tipValue: 'font-medium',
  },
})
