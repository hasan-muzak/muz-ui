import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const clockNormal = tv({
  slots: {
    root: 'group/clock flex w-fit rounded-lg text-on-surface tabular-nums select-none',
    column: 'relative flex h-full w-13 shrink-0 grow flex-col overflow-x-hidden overflow-y-auto overscroll-contain p-1 not-first:border-s not-first:border-outline-variant scrollbar-none',
    option: [
      'flex h-(--mz-cell) shrink-0 cursor-pointer items-center justify-center rounded-md focus-ring [--mz-focus-ring-offset:-2px] hover:bg-row-hover active:bg-row-pressed',
      'aria-selected:bg-tone aria-selected:text-on-tone aria-selected:[--mz-focus-ring-color:var(--mz-on-tone)] forced-colors:aria-selected:bg-[Highlight] forced-colors:aria-selected:text-[HighlightText] forced-colors:aria-selected:forced-color-adjust-none',
      'aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-on-surface/38! aria-disabled:aria-selected:bg-on-surface/12',
    ],
    display: 'flex items-center justify-center gap-3',
    digits: 'flex items-center gap-1 text-headline-lg group-aria-disabled/clock:text-on-surface/38',
    part: [
      'flex cursor-pointer items-center justify-center rounded-md bg-surface-container-highest px-2.5 py-1.5 leading-none focus-ring hover:bg-[color-mix(in_srgb,var(--mz-color-on-surface)_8%,var(--mz-color-surface-container-highest))]',
      'aria-pressed:bg-tone-container aria-pressed:text-on-tone-container forced-colors:border forced-colors:aria-pressed:border-[Highlight]',
      'disabled:pointer-events-none disabled:bg-on-surface/8! disabled:text-on-surface/38!',
    ],
    periods: 'flex flex-col overflow-hidden rounded-md border border-outline-variant text-[0.6875rem]/4 font-medium',
    period: [
      'cursor-pointer px-2 py-0.75 text-on-surface-variant focus-ring [--mz-focus-ring-offset:-2px] not-first:border-t not-first:border-outline-variant hover:bg-row-hover',
      'aria-pressed:bg-tone-container aria-pressed:text-on-tone-container forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:forced-color-adjust-none disabled:pointer-events-none disabled:bg-transparent disabled:text-on-surface/38! disabled:aria-pressed:bg-on-surface/12',
    ],
    dial: 'relative size-(--mz-dial) cursor-pointer touch-none rounded-full bg-surface-container-highest focus-ring data-disabled:cursor-not-allowed data-readonly:cursor-default forced-colors:border',
    // From the middle up, and then turned.
    hand: [
      'pointer-events-none absolute start-1/2 bottom-1/2 -ms-px h-[calc(var(--mz-dial)/2*var(--mz-reach)-var(--mz-number)/2)] w-0.5 origin-bottom bg-(--mz-hand) [--mz-hand:var(--mz-tone)] group-aria-disabled/clock:[--mz-hand:color-mix(in_srgb,var(--mz-color-on-surface)_16%,var(--mz-color-surface-container-highest))] forced-colors:bg-[Highlight]',
      'before:absolute before:-bottom-1 before:start-1/2 before:size-2 before:-translate-x-1/2 before:rounded-full before:bg-(--mz-hand) rtl:before:translate-x-1/2',
      'after:absolute after:start-1/2 after:-top-(--mz-number) after:size-(--mz-number) after:-translate-x-1/2 after:rounded-full after:bg-(--mz-hand) rtl:after:translate-x-1/2 forced-colors:after:bg-[Highlight]',
    ],
    number: 'pointer-events-none absolute flex size-(--mz-number) -translate-1/2 items-center justify-center rounded-full data-inner:text-[0.85em] data-inner:text-on-surface-variant data-selected:text-on-tone data-disabled:text-on-surface/38! forced-colors:data-selected:text-[HighlightText] forced-colors:data-selected:forced-color-adjust-none',
  },
  variants: {
    variant: {
      columns: { root: 'h-[calc(var(--mz-cell)*7+2rem)]' },
      dial: { root: 'flex-col items-center gap-5 p-4' },
    },
    size: {
      xs: { root: 'text-[0.6875rem]/4 [--mz-cell:1.5rem] [--mz-dial:9rem] [--mz-number:1.5rem]', digits: 'text-headline-sm' },
      sm: { root: 'text-xs/4 [--mz-cell:1.75rem] [--mz-dial:11rem] [--mz-number:1.75rem]', digits: 'text-headline-md' },
      md: { root: 'text-sm/5 [--mz-cell:2.125rem] [--mz-dial:13rem] [--mz-number:2rem]' },
      lg: { root: 'text-sm/5 [--mz-cell:2.5rem] [--mz-dial:16rem] [--mz-number:2.5rem]', digits: 'text-display-sm' },
      xl: { root: 'text-base/6 [--mz-cell:3rem] [--mz-dial:19rem] [--mz-number:3rem]', digits: 'text-display-md' },
    },
    /** It follows the pointer at once. Otherwise it turns. */
    dragging: {
      true: {},
      false: { hand: 'transition-[rotate,height] motion-200 ease-standard' },
    },
  },
  defaultVariants: {
    variant: 'columns',
    size: 'md',
  },
})
