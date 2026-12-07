import { tv } from '../../utils/tv'

/**
 * Cohorts in rows, periods in columns, each value a tile coloured by how high it is. Material
 * has none. Its tokens: the accent mixed into the surface, a line of the text colour for what
 * is pointed at.
 */
export const cohortTableMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-3 text-on-surface [--mz-cohort-bg:var(--mz-card-bg,var(--mz-color-background))] [--mz-cohort-inset:var(--mz-list-inset,0rem)]',
    // Around what scrolls and the bar on it, so the bar stays at the top.
    frame: 'relative min-w-0',
    progress: 'absolute inset-x-0 top-0 z-3',
    scroller: 'group/cohort relative min-w-0 overflow-auto overscroll-x-contain',
    // Tiles are apart by their clear borders, so what scrolls below the header does not show through gaps.
    table: 'border-separate border-spacing-0 tabular-nums',
    // The header and the means stay at the top.
    head: 'sticky top-0 z-2 bg-(--mz-cohort-bg)',
    th: [
      'relative border border-transparent px-2 pb-1.5 text-center align-bottom font-normal whitespace-nowrap text-on-surface-variant',
      'after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-pill after:bg-on-surface after:opacity-0',
      'data-active:text-on-surface data-active:after:opacity-100',
    ],
    label: [
      'relative box-border w-(--mz-cohort-label) max-w-(--mz-cohort-label) min-w-(--mz-cohort-label) truncate border border-transparent ps-[calc(var(--mz-cohort-inset)+0.625rem)] pe-3 text-start font-normal whitespace-nowrap',
      'sticky start-0 z-1 bg-(--mz-cohort-bg)',
      'before:absolute before:inset-y-1.5 before:start-(--mz-cohort-inset) before:w-0.5 before:rounded-pill before:bg-on-surface before:opacity-0 data-active:font-medium data-active:before:opacity-100',
    ],
    size: 'sticky start-(--mz-cohort-label) z-1 border border-transparent bg-(--mz-cohort-bg) ps-2 pe-3 text-end whitespace-nowrap text-on-surface-variant',
    cell: [
      'relative rounded-xs border border-transparent bg-clip-padding px-2 text-center whitespace-nowrap outline-hidden',
      'data-heat:bg-[color-mix(in_oklab,var(--mz-tone)_calc(8%+var(--mz-heat)*84%),var(--mz-cohort-bg))] data-strong:text-on-tone',
      // Inside the tile, so the header that stays at the top does not cover its upper edge.
      'data-active:outline-2 data-active:-outline-offset-3 data-active:outline-solid data-active:outline-on-surface',
      'data-pressable:cursor-pointer',
    ],
    summary: 'bg-surface-container-highest font-medium text-on-surface',
    // Room below the means, which stay at the top while the cohorts go below them.
    summaryRow: '[&>*]:border-b-4',
    // A shadow on the last column that stays, once something has scrolled below it.
    edge: 'after:pointer-events-none after:absolute after:inset-y-0 after:-end-3 after:w-3 after:bg-linear-to-r after:from-scrim/12 after:to-transparent after:opacity-0 after:transition-opacity after:motion-150 group-data-scrolled/cohort:after:opacity-100 rtl:after:bg-linear-to-l',
    col: 'data-active:bg-on-surface/4',
    legend: 'flex items-center justify-end gap-2 pe-(--mz-cohort-inset) text-[0.6875rem]/4 text-on-surface-variant',
    legendBar: 'h-1.5 w-20 rounded-pill bg-linear-to-r from-[color-mix(in_oklab,var(--mz-tone)_8%,var(--mz-cohort-bg))] to-tone rtl:bg-linear-to-l',
    // Made-up tiles keep the height and the triangle, with the text over them, as a chart without values does.
    ghost: 'bg-on-surface/5',
    empty: 'pointer-events-none absolute inset-0 z-3 grid place-items-center bg-[radial-gradient(closest-side,var(--mz-cohort-bg)_55%,transparent)]',
    emptyText: 'px-4 text-center text-sm/5 font-medium text-on-surface-variant',
    skeleton: 'h-[1lh] w-full',
  },
  variants: {
    size: {
      xs: {
        root: 'text-[0.6875rem]/4',
        cell: 'h-6 min-w-12',
        label: 'h-6',
        size: 'h-6',
      },
      sm: {
        root: 'text-[0.6875rem]/4',
        cell: 'h-7 min-w-14',
        label: 'h-7',
        size: 'h-7',
      },
      md: {
        root: 'text-sm/5',
        cell: 'h-9 min-w-16',
        label: 'h-9',
        size: 'h-9',
      },
      lg: {
        root: 'text-sm/5',
        cell: 'h-10 min-w-18',
        label: 'h-10',
        size: 'h-10',
      },
      xl: {
        root: 'text-base/6',
        cell: 'h-12 min-w-20',
        label: 'h-12',
        size: 'h-12',
      },
    },
  },
})

export type CohortTableUi = ReturnType<typeof cohortTableMaterial>
