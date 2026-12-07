import { tv } from '../../utils/tv'

/**
 * Material 3 search view, docked: a 56dp search line over a divider, results as a list
 * below it, and full screen on a phone. Material has no command palette; this is the search
 * view with the rows of our menus, so what is highlighted looks as it does there. Filters are
 * filter chips, or the drawer's pills beside the results.
 * https://m3.material.io/components/search/specs
 */
export const commandCenterMaterial = tv({
  slots: {
    root: 'flex max-h-full min-h-0 w-full flex-col overflow-hidden text-start text-sm/5 text-on-surface [--mz-command-height:24rem]',
    header: 'relative flex h-12 shrink-0 items-center gap-1 border-b border-outline-variant px-2',
    // Before the input on the screen, after it for focus.
    start: 'order-first flex min-w-0 shrink-0 items-center',
    back: 'rtl:[&_[data-mz-icon]]:-scale-x-100',
    close: 'sm:hidden rtl:[&_[data-mz-icon]]:-scale-x-100',
    lead: 'flex size-9 shrink-0 items-center justify-center text-on-surface-variant [--mz-icon-size:1.25rem]',
    leadSymbol: '',
    crumb: 'flex max-w-48 min-w-0 items-center gap-0.5 text-on-surface-variant [--mz-icon-size:1.125rem]',
    crumbLabel: 'truncate',
    crumbIcon: 'rtl:-scale-x-100',
    input: 'h-full min-w-0 grow bg-transparent px-1 text-sm/5 text-on-surface outline-none placeholder:text-on-surface-variant [&::-webkit-search-cancel-button]:hidden',
    trail: 'flex shrink-0 items-center gap-1',
    progress: 'absolute inset-x-0 -bottom-px',
    chips: 'shrink-0 border-b border-outline-variant px-4 py-2.5',
    body: 'flex min-h-0 grow',
    side: 'hidden w-52 shrink-0 flex-col gap-0.5 overflow-y-auto border-e border-outline-variant p-2 sm:flex',
    sideItem: [
      'relative flex h-9 w-full shrink-0 cursor-pointer items-center gap-2.5 rounded-pill px-4 text-start text-sm/5 text-on-surface-variant outline-none select-none focus-ring [--mz-icon-size:1.125rem]',
      'transition-colors motion-150 hover:bg-row-hover data-active:bg-row-selected data-active:font-medium data-active:text-on-surface',
    ],
    sideIcon: 'shrink-0',
    sideLabel: 'truncate',
    sideCount: 'ms-auto text-[0.6875rem]/4 tabular-nums',
    results: 'relative max-h-(--mz-command-height) min-h-0 grow overflow-y-auto overscroll-contain scroll-py-2',
    sections: 'flex flex-col py-2',
    group: 'flex min-w-0 flex-col gap-0.5 px-2 not-first:mt-2',
    groupLabel: 'truncate px-2.5 pt-1.5 pb-1 text-[0.6875rem]/4 font-medium text-on-surface-variant',
    path: 'text-on-surface-variant',
    circle: '-mx-[calc((1.5rem-var(--mz-icon-size))/2)] flex size-6 shrink-0 items-center justify-center rounded-pill bg-tone-container text-on-tone-container [--mz-icon-size:0.875rem]',
    circleSymbol: '',
    arrow: 'rtl:-scale-x-100',
    more: 'text-tone',
    tiles: 'grid grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] gap-1',
    tile: [
      'relative flex min-w-0 cursor-pointer flex-col items-center gap-2 overflow-hidden rounded-md px-2 py-3 text-center outline-none select-none',
      'transition-colors motion-150 data-highlighted:bg-row-hover data-disabled:pointer-events-none data-disabled:text-on-surface/38',
      'forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:outline-[Highlight] forced-colors:data-highlighted:outline-solid',
    ],
    tileIcon: 'flex size-10 shrink-0 items-center justify-center rounded-pill bg-tone-container text-on-tone-container [--mz-icon-size:1.25rem]',
    tileIconSymbol: '',
    tileLabel: 'max-w-full truncate text-sm/5 font-medium',
    tileDescription: 'max-w-full truncate text-[0.6875rem]/4 text-on-surface-variant',
    empty: 'px-6 py-6',
    emptyState: 'p-0',
    footer: 'flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-outline-variant px-4 py-2 text-[0.6875rem]/4 text-on-surface-variant',
    hint: 'inline-flex items-center gap-1.5 pointer-coarse:hidden',
    footerEnd: 'ms-auto flex items-center gap-2',
    // The dialog's title names it for screen readers; the search line is the header you see.
    dialogHeader: 'sr-only',
    dialogBody: 'flex flex-col overflow-hidden p-0 first:pt-0 last:pb-0',
  },
  variants: {
    inline: {
      true: { root: 'rounded-xl border border-outline-variant bg-surface-bright' },
      // Full screen on a phone: the results take what is left.
      false: { root: 'max-sm:h-full', results: 'max-sm:max-h-none' },
    },
    columns: {
      true: { sections: 'sm:grid sm:grid-cols-2 sm:gap-y-2 sm:[&>[data-tiles]]:col-span-full', group: 'sm:not-first:mt-0' },
    },
    size: {
      xs: { root: '' },
      sm: { root: '' },
      md: { root: '' },
      lg: { root: '' },
      xl: { root: '' },
    },
  },
  compoundVariants: [
    {
      inline: true,
      size: 'xs',
      class: { root: 'max-w-80' },
    },
    {
      inline: true,
      size: 'sm',
      class: { root: 'max-w-96' },
    },
    {
      inline: true,
      size: 'md',
      class: { root: 'max-w-120' },
    },
    {
      inline: true,
      size: 'lg',
      class: { root: 'max-w-160' },
    },
    {
      inline: true,
      size: 'xl',
      class: { root: 'max-w-224' },
    },
  ],
})
