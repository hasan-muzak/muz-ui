import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const calendarNormal = tv({
  slots: {
    root: 'flex w-fit max-w-full flex-col rounded-lg p-3 text-on-surface select-none sm:flex-row',
    // Over the padding of the root, so its line goes from edge to edge. On a phone it is a row above.
    shortcuts: '-mx-3 -mt-3 mb-3 flex gap-1 overflow-x-auto max-sm:[contain:inline-size] border-b border-outline-variant p-2 sm:-my-3 sm:-ms-3 sm:me-3 sm:w-32 sm:flex-col sm:overflow-x-visible sm:border-e sm:border-b-0',
    shortcut: 'shrink-0 sm:justify-start',
    main: 'min-w-0',
    months: 'flex flex-col gap-4 sm:flex-row',
    // On a phone one month at a time.
    month: 'not-first:max-sm:hidden w-[calc(var(--mz-cell)*var(--mz-columns,7))]',
    header: 'flex h-9 items-center justify-between',
    titles: 'flex min-w-0 grow items-center justify-center',
    title: 'inline-flex h-7 cursor-pointer items-center rounded-md px-2.5 font-medium whitespace-nowrap not-first:-ms-1 focus-ring not-disabled:hover:bg-row-hover disabled:cursor-default',
    /** A part of the title that opens nothing, such as the year while the years are open. */
    titleText: 'px-1 font-medium',
    nav: 'shrink-0',
    /** As tall in each view and month, so that nothing below it jumps. */
    body: 'h-[calc(var(--mz-cell)*7)]',
    grid: 'w-full table-fixed border-separate border-spacing-0 animate-fade-in',
    weekday: 'h-(--mz-cell) p-0 text-center text-[0.6875rem]/4 font-normal text-on-surface-variant',
    weekNumber: 'p-0 text-center text-[0.6875rem]/4 font-normal text-on-surface-variant/80 tabular-nums',
    cell: [
      'relative h-(--mz-cell) p-0 text-center',
      'before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-px',
      // What is chosen. Under the first and last one it starts in their middle.
      'data-[range=middle]:before:bg-tone/10 data-[range=start]:before:start-1/2 data-[range=start]:before:bg-tone/10 data-[range=end]:before:end-1/2 data-[range=end]:before:bg-tone/10',
      // What would be chosen with a press here.
      'data-[preview=start]:before:start-1/2 data-[preview]:before:border-y data-[preview]:before:border-dashed data-[preview]:before:border-tone/60',
      'data-[preview=end]:before:rounded-e-md data-[preview=end]:before:border-e data-[preview=first]:before:rounded-s-md data-[preview=first]:before:border-s data-[preview=last]:before:end-1/2',
      'first-of-type:before:rounded-s-md last-of-type:before:rounded-e-md',
      // At the edge it ends, and goes on in the next week.
      'first-of-type:data-[preview]:before:border-s last-of-type:data-[preview]:before:border-e',
    ],
    day: [
      'relative inline-flex cursor-pointer items-center justify-center rounded-md tabular-nums focus-ring [--mz-focus-ring-offset:1px] hover:bg-row-hover active:bg-row-pressed',
      'data-outside:text-on-surface-variant/60',
      'data-today:font-medium data-today:not-data-selected:text-tone data-today:not-data-selected:ring-1 data-today:not-data-selected:ring-tone data-today:not-data-selected:ring-inset',
      'data-selected:bg-tone data-selected:text-on-tone data-selected:hover:bg-[color-mix(in_srgb,var(--mz-on-tone)_8%,var(--mz-tone))] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText] forced-colors:data-selected:forced-color-adjust-none forced-colors:data-today:underline',
      'aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-on-surface/38! aria-disabled:ring-on-surface/38! aria-disabled:data-selected:bg-on-surface/12',
      'data-readonly:pointer-events-none',
    ],
    footer: 'mt-1 border-t border-outline-variant pt-2',
  },
  variants: {
    size: {
      xs: { root: 'text-[0.6875rem]/4 [--mz-cell:1.5rem]' },
      sm: { root: 'text-xs/4 [--mz-cell:1.75rem]' },
      md: { root: 'text-sm/5 [--mz-cell:2.125rem]' },
      lg: { root: 'text-sm/5 [--mz-cell:2.5rem]', weekday: 'text-xs/4', weekNumber: 'text-xs/4' },
      xl: { root: 'text-base/6 [--mz-cell:3rem]', weekday: 'text-sm/5', weekNumber: 'text-sm/5' },
    },
    view: {
      day: { day: 'size-[calc(var(--mz-cell)-0.125rem)]' },
      month: {
        body: 'py-2',
        grid: 'h-full',
        cell: 'before:inset-y-auto before:top-1/2 before:h-9 before:-translate-y-1/2',
        day: 'h-9 w-[calc(100%-0.25rem)]',
      },
      year: {
        body: 'py-2',
        grid: 'h-full',
        cell: 'before:inset-y-auto before:top-1/2 before:h-9 before:-translate-y-1/2',
        day: 'h-9 w-[calc(100%-0.25rem)]',
      },
    },
    weekNumbers: {
      true: { root: '[--mz-columns:8]' },
    },
    disabled: {
      true: { root: 'text-on-surface/38' },
    },
  },
  defaultVariants: {
    size: 'md',
    view: 'day',
  },
})
