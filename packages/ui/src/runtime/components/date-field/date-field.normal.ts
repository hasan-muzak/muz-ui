import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const dateFieldNormal = tv({
  slots: {
    split: 'flex flex-col items-start gap-4 sm:flex-row *:min-w-0 *:grow *:basis-0 max-sm:*:w-full',
    /** The numbers are in this order in every direction of writing. */
    input: 'tabular-nums rtl:text-right data-pattern:text-on-surface-variant',
    trailingIcon: '',
    dash: 'relative mt-(--mz-field-top,0px) shrink-0 text-on-surface-variant opacity-[calc(1-var(--mz-rest,0))] group-data-disabled/field:text-on-surface/38',
    panel: 'max-w-[min(var(--reka-popover-content-available-width),60rem)]',
    parts: 'flex w-fit max-w-full min-w-full flex-col items-center sm:flex-row sm:items-stretch',
    times: 'flex max-w-full grow flex-col max-sm:w-full',
    /** The clocks beside each other. */
    clocks: 'flex grow',
    /** One of them, with its name. */
    time: 'flex min-w-0 grow flex-col not-first:border-s not-first:border-outline-variant',
    heading: 'flex h-9 shrink-0 items-center justify-center gap-1 border-b border-outline-variant px-2 text-[0.6875rem]/4 font-medium text-on-surface-variant',
    headingText: 'truncate',
    nextDay: 'rounded-xs bg-tone/10 px-1 text-tone tabular-nums',
    /** Which end the dial is about. */
    ends: 'flex gap-1 p-3 pb-0',
    end: 'grow basis-0',
    clock: 'w-full grow rounded-none',
    // Always in reach, also where the rest has to scroll.
    footer: 'sticky bottom-0 z-1 bg-surface-bright border-t border-outline-variant px-3 py-2',
  },
  variants: {
    range: {
      true: { input: 'field-sizing-content grow-0 last-of-type:grow' },
    },
    /** One part after the other from left to right, also where the language would mix them. */
    linear: {
      true: { input: '[unicode-bidi:bidi-override]' },
    },
    columns: {
      false: { clock: 'h-auto' },
    },
    /** Beside a calendar it is as tall as that, and below one on a phone not taller than it has to be. */
    beside: {
      true: { times: 'max-sm:border-t max-sm:border-outline-variant sm:border-s sm:border-outline-variant' },
    },
  },
  compoundVariants: [
    {
      columns: true,
      beside: true,
      class: { clock: 'max-sm:h-40 sm:h-0' },
    },
  ],
})
