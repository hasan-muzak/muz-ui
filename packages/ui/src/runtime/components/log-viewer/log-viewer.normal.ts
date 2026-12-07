import { tv } from '../../utils/tv'

/**
 * Normal theme log viewer: the same lines, with small capitals over the columns and a
 * bordered chip, as a dashboard has them.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 *
 * `--mz-log-bg` is under the header and in full screen, the card's own in a card.
 * `--mz-log-inset` is the space at the edges, which a `flush` card sets to its own.
 * `--mz-log-cols` is the grid of every line, set by the component from its columns.
 */
export const logViewerNormal = tv({
  slots: {
    root: [
      'group/log relative flex min-h-0 w-full min-w-0 flex-col overflow-hidden text-on-surface tone-primary @container/mz-log',
      '[--mz-log-bg:var(--mz-card-bg,var(--mz-color-surface))] [--mz-log-inset:var(--mz-list-inset,1rem)]',
    ],
    header: 'flex min-h-12 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 px-(--mz-log-inset) py-2',
    heading: 'me-auto flex min-w-0 items-baseline gap-2',
    title: 'truncate text-sm font-medium',
    count: 'shrink-0 text-[0.6875rem] text-on-surface-variant tabular-nums',
    actions: 'flex flex-wrap items-center gap-1',
    // Below the title and the buttons when there is little room.
    search: 'max-w-72 min-w-40 flex-1 basis-48 @max-3xl/mz-log:order-last @max-3xl/mz-log:max-w-none @max-3xl/mz-log:basis-full',
    columns: 'grid grid-cols-(--mz-log-cols) @max-xl/mz-log:grid-cols-(--mz-log-cols-narrow) items-center gap-x-2 border-y border-outline-variant bg-(--mz-log-bg) px-(--mz-log-inset) text-[0.625rem] font-medium tracking-wide text-on-surface-variant uppercase',
    column: 'truncate',
    body: 'relative flex min-h-0 flex-1 flex-col',
    scroller: 'relative min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none',
    list: 'relative w-full',
    entry: [
      'group/entry grid grid-cols-(--mz-log-cols) @max-xl/mz-log:grid-cols-(--mz-log-cols-narrow) gap-x-2 px-(--mz-log-inset)',
      'hover:bg-row-hover active:not-data-expanded:bg-row-pressed data-expanded:bg-row-hover',
      // Inside the line, as the lines above and below would cover it.
      'focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)]',
    ],
    row: '',
    cell: 'min-w-0',
    /** Holds the expand button on the first line of an entry. */
    chevronBox: 'flex h-[1lh] items-center',
    chevron: [
      'relative inline-flex size-(--mz-icon-size) cursor-pointer items-center justify-center rounded-pill text-on-surface-variant',
      'transition-[rotate] motion-200 ease-standard group-data-expanded/entry:rotate-90 rtl:-scale-x-100 rtl:group-data-expanded/entry:-rotate-90',
    ],
    severity: 'flex items-center',
    date: '@max-xl/mz-log:hidden',
    time: 'font-mono whitespace-nowrap text-on-surface-variant tabular-nums',
    summary: 'flex min-w-0 items-baseline gap-2',
    source: 'shrink-0 rounded-sm inset-ring inset-ring-outline-variant px-1 font-sans text-[0.6875rem] text-on-surface-variant',
    message: 'min-w-0 font-mono',
    // Under the line, from its severity on, with a guide down its side as in nested lists.
    detail: 'col-[2/-1] min-w-0 cursor-auto pb-3',
    // Opens by its rows growing from nothing, so the height animates.
    detailFrame: 'grid transition-[grid-template-rows,visibility] motion-200 ease-standard',
    detailInner: 'min-h-0 overflow-hidden',
    detailBar: 'flex min-h-7 items-center gap-0.5 border-s border-outline-variant ps-3',
    /** The buttons at the end of the bar: Copy and `entry-actions`. */
    detailActions: 'ms-auto flex items-center gap-1',
    detailTab: 'cursor-pointer rounded-xs px-1.5 py-0.5 text-[0.6875rem] font-medium text-on-surface-variant hover:bg-row-hover hover:text-on-surface aria-pressed:bg-row-selected aria-pressed:text-on-surface focus-ring',
    fields: 'grid grid-cols-[minmax(6rem,max-content)_minmax(0,1fr)] border-s border-outline-variant ps-1.5 font-mono text-[0.6875rem]/4',
    field: 'col-span-2 grid grid-cols-subgrid gap-x-6 rounded-xs px-1.5 py-0.5 hover:bg-row-hover',
    fieldKey: 'truncate text-on-surface-variant',
    fieldValue: 'whitespace-pre-wrap select-text [overflow-wrap:anywhere]',
    json: 'max-h-96 overflow-auto border-s border-outline-variant py-1 ps-3 font-mono text-[0.6875rem]/4 whitespace-pre-wrap text-on-surface select-text [overflow-wrap:anywhere]',
    jsonKey: 'text-info',
    jsonString: 'text-success',
    jsonNumber: 'text-tertiary',
    jsonLiteral: 'text-warning',
    edge: 'flex min-h-11 items-center justify-center gap-2 px-(--mz-log-inset) py-1 text-center text-[0.6875rem] text-on-surface-variant',
    edgeIcon: 'text-error',
    /** The dot beside Live. */
    liveDot: 'size-1.5 rounded-full bg-success',
    jump: 'absolute start-1/2 bottom-3 z-2 -translate-x-1/2 shadow-elevation-2 rtl:translate-x-1/2',
    footer: 'flex min-h-10 flex-wrap items-center gap-x-3 gap-y-1 border-t border-outline-variant px-(--mz-log-inset) py-1.5 text-[0.6875rem] text-on-surface-variant',
    progress: 'absolute inset-x-0 top-0 z-3',
    empty: 'flex min-h-0 flex-1 items-center justify-center overflow-auto p-4',
    emptyState: 'p-0',
    skeleton: 'h-[1lh]',
  },
  variants: {
    size: {
      xs: {
        root: 'text-[0.6875rem]/4 [--mz-icon-size:0.75rem]',
        columns: 'h-5',
        cell: 'py-0.5',
      },
      sm: {
        root: 'text-[0.6875rem]/4 [--mz-icon-size:0.875rem]',
        columns: 'h-6',
        cell: 'py-1',
      },
      md: {
        root: 'text-sm/5 [--mz-icon-size:1rem]',
        columns: 'h-7',
        cell: 'py-1.5',
      },
      lg: {
        root: 'text-sm/5 [--mz-icon-size:1.125rem]',
        columns: 'h-9 text-[0.6875rem]',
        cell: 'py-1.5',
      },
      xl: {
        root: 'text-base/6 [--mz-icon-size:1.25rem]',
        columns: 'h-10 text-xs',
        cell: 'py-2',
      },
    },
    wrap: {
      true: { message: 'break-words whitespace-pre-wrap' },
      false: { message: 'truncate' },
    },
    fullscreen: {
      true: { root: 'fixed! inset-0 z-40 h-auto! max-h-none! bg-(--mz-log-bg)' },
    },
  },
  defaultVariants: {
    size: 'md',
    wrap: false,
  },
})
