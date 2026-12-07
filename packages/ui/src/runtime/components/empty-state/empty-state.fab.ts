import { tv } from '../../utils/tv'
import { emptyStateNormal } from './empty-state.normal'

/**
 * Fab empty state. The art is drawn in fabkit's flat raised surfaces (#18181c, #202024) with
 * hairlines of 10 % white and no shadows; tiles and marks take its 8 / 12px corners. Framed,
 * the box has the card's 12px corners.
 */
export const emptyStateFab = tv({
  extend: emptyStateNormal,
  slots: {
    ring: 'first:bg-on-surface/5',
    mark: 'rounded-sm bg-surface-container shadow-none',
    tile: 'rounded-xl shadow-none',
    row: 'rounded-lg bg-surface-container-low data-lit:bg-surface-container data-lit:shadow-elevation-2',
    person: 'shadow-none',
    rowDot: 'bg-on-surface/10',
    rowLine: 'bg-on-surface/10',
    chart: 'rounded-xl bg-surface-container-low shadow-none',
    chartTitle: 'bg-on-surface/10',
    title: 'font-semibold tracking-[-0.005em]',
  },
  variants: {
    variant: {
      plain: {},
      outlined: { root: 'rounded-xl border-outline-variant bg-surface-container-low' },
      dashed: { root: 'rounded-xl border-outline' },
    },
    accent: {
      true: { tile: 'bg-tone-container' },
      false: { tile: 'bg-surface-container-low', rowDot: 'in-data-lit:bg-on-surface/15' },
    },
  },
})
