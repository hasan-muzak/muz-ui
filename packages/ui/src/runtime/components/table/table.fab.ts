import { tv } from '../../utils/tv'
import { tableNormal } from './table.normal'

/**
 * Fab table, after the order and library tables of fab.com: on the page's #101014, header text
 * in the 65 % grey at a 40px row, body rows of 56px with 16px of padding at the edges, hairlines
 * of 10 % white. No striping: a row lightens by 5 % under the pointer and 10 % when selected,
 * the neutral fills fabkit uses for list rows. Controls are round, bulk bars have 12px corners.
 */
export const tableFab = tv({
  extend: tableNormal,
  slots: {
    root: 'tone-primary [--mz-table-inset:var(--mz-list-inset,1rem)]',
    th: 'border-outline-variant px-4 font-medium tracking-[0.02em] text-on-surface-variant',
    sort: 'rounded-sm stacked:border-outline stacked:data-sorted:border-transparent stacked:data-sorted:bg-on-surface stacked:data-sorted:text-surface',
    tr: [
      'data-odd:[--mz-row-bg:var(--mz-table-bg)]',
      'hover:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-on-surface)_5%,var(--mz-table-bg))]',
      'data-selected:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-on-surface)_10%,var(--mz-table-bg))]',
      'data-selected:hover:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-on-surface)_15%,var(--mz-table-bg))]',
      'transition-[background-color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    ],
    td: 'border-outline-variant px-4',
    footer: 'border-outline-variant',
    bulk: 'rounded-xl bg-on-surface/10 py-1.5 ps-4 pe-1.5',
    expand: 'rounded-full hover:bg-on-surface/15 active:bg-on-surface/5',
    dropLine: 'bg-on-surface',
    dragLabel: 'rounded-md bg-surface-container-highest/70 text-on-surface backdrop-blur-[2.34rem]',
    resizer: 'hover:after:bg-on-surface/65 focus-visible:after:bg-on-surface/65 data-active:after:bg-on-surface/65',
  },
  variants: {
    size: {
      xs: { th: 'h-7 px-2.5', td: 'h-8 px-2.5' },
      sm: { th: 'h-8 px-3 text-xs/4', td: 'h-10 px-3' },
      md: { th: 'h-10 text-xs/4', td: 'h-14 py-2' },
      lg: { th: 'h-11 text-sm/5', td: 'h-16 py-3' },
      xl: { th: 'h-12 text-sm/5', td: 'h-18 py-4' },
    },
  },
})
