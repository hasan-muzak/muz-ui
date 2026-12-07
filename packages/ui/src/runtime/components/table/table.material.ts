import { tv } from '../../utils/tv'

/**
 * Material 3 has no data table; this follows the one of Material 2 with the colours and the
 * type of 3, tighter like the other controls.
 *
 * `--mz-table-bg` is under fixed cells, which have to cover what scrolls below them. A card,
 * a dialog or a layout says its own (`--mz-card-bg`); without one it is the page. `--mz-row-bg` is that with the state of the row on it.
 * `--mz-table-inset` is the space at the edges, which a `flush` card sets to its own.
 *
 * `stacked:` is a table narrower than its `stack`: every row is a card, see css/index.css.
 */
export const tableMaterial = tv({
  slots: {
    root: [
      'group/table relative flex min-w-0 flex-col text-on-surface tone-primary',
      '[--mz-table-bg:var(--mz-card-bg,var(--mz-color-background))] [--mz-table-inset:var(--mz-list-inset,1rem)]',
    ],
    scroller: 'relative min-w-0 overflow-auto overscroll-x-contain',
    table: [
      'w-full border-separate border-spacing-0 text-start',
      // The last line is the edge of the card, or that of the footer.
      '[&>tbody:last-child>tr:last-child>td]:border-b-0',
      'stacked:block stacked:w-full!',
    ],
    thead: [
      'stacked:sticky stacked:top-0 stacked:z-2 stacked:block stacked:bg-(--mz-table-bg)',
      // The header of a card is a row of sort buttons.
      '[&>tr]:stacked:flex [&>tr]:stacked:flex-wrap [&>tr]:stacked:items-center [&>tr]:stacked:gap-1 [&>tr]:stacked:border-b [&>tr]:stacked:border-outline-variant [&>tr]:stacked:px-(--mz-table-inset) [&>tr]:stacked:py-1.5',
      '[&>tr]:stacked:before:me-1 [&>tr]:stacked:before:text-on-surface-variant [&>tr]:stacked:before:content-[attr(data-mz-sort-label)]',
    ],
    th: [
      'sticky top-0 z-2 border-b border-outline-variant bg-(--mz-table-bg) px-3 text-start align-middle font-normal whitespace-nowrap text-on-surface-variant',
      'first:ps-(--mz-table-inset) last:pe-(--mz-table-inset)',
      'stacked:static stacked:h-auto stacked:border-0 stacked:bg-transparent stacked:p-0 stacked:first:ps-0 stacked:last:pe-0',
    ],
    sort: [
      'group/sort relative -mx-1.5 inline-flex min-w-0 cursor-pointer items-center gap-1 rounded-xs px-1.5 py-0.5 font-[inherit] text-inherit focus-ring',
      'hover:text-on-surface data-sorted:text-on-surface aria-disabled:cursor-progress aria-disabled:opacity-60',
      'stacked:mx-0 stacked:rounded-pill stacked:border stacked:border-outline-variant stacked:px-2.5 stacked:data-sorted:border-tone stacked:data-sorted:bg-tone-tint stacked:data-sorted:text-tone',
    ],
    sortIcon: 'shrink-0 text-[length:var(--mz-icon-size)] transition-[opacity,rotate] motion-150 ease-standard',
    body: [
      'group/body',
      'stacked:block stacked:border-b stacked:border-outline-variant stacked:bg-(--mz-row-bg) stacked:px-(--mz-table-inset) stacked:py-2 stacked:last:border-b-0',
    ],
    tr: [
      '[--mz-row-bg:var(--mz-table-bg)]',
      // Opaque, as fixed cells cover what scrolls below them.
      'data-odd:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-on-surface)_2.5%,var(--mz-table-bg))]',
      'hover:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-on-surface)_5%,var(--mz-table-bg))]',
      'data-selected:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-primary)_10%,var(--mz-table-bg))]',
      'data-selected:hover:[--mz-row-bg:color-mix(in_oklab,var(--mz-color-primary)_14%,var(--mz-table-bg))]',
      'focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)]',
      'stacked:grid stacked:grid-cols-[auto_minmax(0,1fr)_auto]',
    ],
    td: [
      'border-b border-outline-variant bg-(--mz-row-bg) px-3 align-middle',
      'first:ps-(--mz-table-inset) last:pe-(--mz-table-inset)',
      'stacked:static stacked:col-start-2 stacked:grid stacked:h-auto stacked:py-1 stacked:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] stacked:items-center stacked:gap-3 stacked:border-0 stacked:bg-transparent stacked:px-0 stacked:text-end stacked:first:ps-0 stacked:last:pe-0',
    ],
    cardLabel: 'hidden text-start text-on-surface-variant stacked:block',
    control: 'w-0 px-0 text-center stacked:row-start-1 stacked:block stacked:w-auto! stacked:px-0 stacked:pt-0',
    expanded: 'border-b border-outline-variant bg-(--mz-table-bg) p-0 not-data-open:border-b-0 stacked:block stacked:border-0 stacked:bg-transparent',
    empty: 'border-b-0 bg-(--mz-table-bg) px-(--mz-table-inset) py-6 text-center text-on-surface-variant stacked:block',
    skeleton: '',
    progress: 'absolute inset-x-0 z-3 -translate-y-1/2',
    footer: 'flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 border-t border-outline-variant px-(--mz-table-inset) text-on-surface-variant',
    dropLine: 'pointer-events-none absolute top-0 z-4 w-0.5 -translate-x-1/2 rounded-pill bg-primary',
    // Above the table. The bar of the selected rows takes its place at the same height, so no row moves under the pointer.
    toolbar: 'px-(--mz-table-inset) py-2',
    tools: 'flex min-h-10 min-w-0 flex-wrap items-center gap-2',
    search: 'max-w-80 min-w-40 flex-1 basis-48',
    results: 'text-sm text-on-surface-variant tabular-nums',
    toolbarEnd: 'ms-auto flex flex-wrap items-center gap-1',
    bulk: 'flex min-h-10 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-md bg-tone-tint py-1 ps-3 pe-1 text-on-surface',
    bulkCount: 'text-sm text-on-surface-variant tabular-nums',
    // In a card the actions go below, so the bar is two lines as the toolbar is.
    bulkActions: 'flex flex-wrap items-center gap-1 stacked:order-last stacked:basis-full',
    bulkClear: 'ms-auto',
    /** The checkboxes, of the header and of the rows. */
    checkbox: 'flex',
    /** What is in a header: its name or sort button, and the info button. */
    thContent: 'inline-flex max-w-full items-center gap-1 align-middle',
    /** The name of a column, in its header or its sort button. */
    thLabel: '',
    /** The place of a column in a sort by more than one. */
    sortPlace: 'text-[0.625rem] leading-none tabular-nums',
    /** The button with a column's description. */
    info: 'inline-flex shrink-0 cursor-help rounded-pill text-on-surface-variant focus-ring stacked:hidden',
    /** The handle that moves a column. */
    move: 'absolute inset-y-0 start-0 flex w-3 cursor-grab items-center justify-center text-on-surface-variant opacity-0 outline-none group-hover/th:opacity-60 focus-visible:opacity-100 focus-visible:text-primary stacked:hidden [--mz-icon-size:0.875rem]',
    /** The empty cells above and below the rows in view, as high as those not drawn. */
    spacer: 'border-0 p-0',
    /** The button that expands a row. */
    expand: 'relative inline-flex size-7 cursor-pointer items-center justify-center rounded-pill text-on-surface-variant focus-ring',
    expandIcon: 'transition-[rotate] motion-200 ease-standard rtl:-scale-x-100',
    /** Around the value of a cell. */
    cell: 'stacked:whitespace-normal stacked:overflow-visible',
    /** The text of a value without a slot. */
    value: '',
    /** The row of `expanded`. */
    expandedRow: 'stacked:block',
    // Opens by its rows growing from nothing, so the height animates.
    expandedFrame: 'grid transition-[grid-template-rows,visibility] motion-200 ease-standard',
    expandedInner: 'min-h-0 overflow-hidden',
    expandedContent: 'px-(--mz-table-inset) py-3 stacked:px-0',
    emptyBody: 'stacked:block',
    emptyRow: 'stacked:block',
    emptyState: 'p-0',
    pagination: 'w-full',
    /** The name of a column being dragged, beside the pointer. */
    dragLabel: 'pointer-events-none fixed z-50 rounded-sm bg-inverse-surface px-2 py-1 text-sm/5 text-inverse-on-surface shadow-elevation-2',
    resizer: [
      // Inside its header: the next one would cover what is past the edge.
      'absolute inset-y-0 end-0 z-1 w-2 cursor-col-resize touch-none outline-none select-none',
      'after:absolute after:inset-y-2 after:end-0 after:w-0.5 after:rounded-pill after:bg-outline-variant after:opacity-0 after:transition-opacity after:motion-150',
      'group-hover/th:after:opacity-100 hover:after:bg-primary focus-visible:after:bg-primary focus-visible:after:opacity-100 data-active:after:bg-primary data-active:after:opacity-100',
      'stacked:hidden',
    ],
  },
  variants: {
    /** A container for `stacked:`. It is as wide as what it is in, and never as wide as its content. */
    stack: {
      true: { root: 'w-full @container/mz-table' },
    },
    size: {
      xs: {
        root: 'text-xs/4 [--mz-icon-size:0.75rem] [--mz-table-control:1.5rem]',
        th: 'h-8 text-[0.6875rem]/4',
        td: 'h-8 py-0.5',
        footer: 'py-1',
      },
      sm: {
        root: 'text-xs/4 [--mz-icon-size:0.875rem] [--mz-table-control:1.75rem]',
        th: 'h-9 text-[0.6875rem]/4',
        td: 'h-9 py-1',
        footer: 'py-1.5',
      },
      md: {
        root: 'text-sm/5 [--mz-icon-size:1rem] [--mz-table-control:2.25rem]',
        th: 'h-10 text-sm/5',
        td: 'h-11 py-2',
        footer: 'py-2',
      },
      lg: {
        root: 'text-sm/5 [--mz-icon-size:1.125rem] [--mz-table-control:2.25rem]',
        th: 'h-12 text-sm/5',
        td: 'h-13 py-3',
        footer: 'py-2.5',
      },
      xl: {
        root: 'text-base/6 [--mz-icon-size:1.25rem] [--mz-table-control:2.5rem]',
        th: 'h-14 text-sm/5',
        td: 'h-15 py-4',
        footer: 'py-3',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
