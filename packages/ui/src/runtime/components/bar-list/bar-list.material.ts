import { tv } from '../../utils/tv'

/**
 * How many of each, in a list: the name, a bar for its share and the number. Material has
 * none. Its tokens: a quiet track, the accent for the bar, the number in the text colour.
 */
export const barListMaterial = tv({
  slots: {
    // The bars are a column of their own, so they begin and end in one line.
    // Empty, it fills the rest of its card and its note is in the middle of it.
    root: 'm-0 grid list-none grid-cols-[minmax(0,1fr)_minmax(2.5rem,36%)_auto] items-center gap-x-3 p-0 text-on-surface data-mz-fill:grow',
    /** The list item around a row, which lays it out in the columns of the list. */
    item: 'col-span-full grid grid-cols-subgrid',
    row: [
      'relative col-span-full -mx-1.5 grid grid-cols-subgrid items-center rounded-xs px-1.5 text-start text-inherit no-underline outline-none',
      'data-pressable:cursor-pointer data-pressable:focus-ring data-pressable:hover:bg-row-hover data-active:bg-row-hover',
    ],
    icon: 'me-1.5 inline-flex shrink-0 align-[-0.125em] text-on-surface-variant',
    label: 'min-w-0 truncate',
    track: 'h-1.5 overflow-hidden rounded-pill bg-surface-container-highest',
    bar: 'block h-full rounded-pill bg-tone transition-[width] motion-300 ease-standard',
    value: 'text-end font-medium tabular-nums',
    // Without rows: empty rows keep the height of the list, and a note stands in the middle of them.
    empty: 'relative col-span-full grid grid-cols-subgrid',
    ghost: 'invisible block',
    /** The box of an empty row, as high as a line. */
    ghostLabel: 'flex h-[1lh]',
    emptyLabel: 'absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center',
    emptyIcon: 'grid size-8 shrink-0 place-items-center rounded-full bg-surface-container-high text-on-surface-variant [--mz-icon-size:1.125rem]',
    emptyText: 'text-on-surface-variant',
    // As thick as the track, and centred on a line of text, so it sits where the row will.
    skeleton: 'h-2 rounded-pill my-[calc((1lh-0.5rem)/2)]',
  },
  variants: {
    size: {
      xs: { root: 'text-[0.6875rem]/4', row: 'py-0.5', icon: '[--mz-icon-size:0.75rem]' },
      sm: { root: 'text-xs/4', row: 'py-1', icon: '[--mz-icon-size:0.875rem]' },
      md: { root: 'text-sm/5', row: 'py-1.5', icon: '[--mz-icon-size:1rem]' },
      lg: { root: 'text-sm/5', row: 'py-2', icon: '[--mz-icon-size:1.125rem]' },
      xl: { root: 'text-base/6', row: 'py-2.5', icon: '[--mz-icon-size:1.25rem]' },
    },
  },
})

export type BarListUi = ReturnType<typeof barListMaterial>
