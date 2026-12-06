import { tv } from '../../utils/tv'

/** The cost calculator in the Normal theme. PROVISIONAL; slots and variants as in Material. */
export const pricingCalculatorNormal = tv({
  slots: {
    root: '@container/calc w-full min-w-0 text-on-surface [--mz-pricing-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
    frame: 'grid min-w-0',
    main: 'flex min-w-0 flex-col gap-6',
    title: 'text-xs font-medium text-on-surface-variant',
    fields: 'grid min-w-0 gap-x-8 gap-y-7',
    field: 'flex min-w-0 flex-col gap-2',
    fieldHead: 'flex items-baseline justify-between gap-4',
    fieldLabel: 'text-xs font-medium',
    fieldValue: 'text-xs font-medium tabular-nums',
    fieldDescription: 'text-[0.6875rem] text-on-surface-variant',
    choices: 'grid grid-cols-1 gap-2 @md/calc:grid-cols-2',
    choice: [
      'group/choice relative flex cursor-pointer flex-col gap-0.5 border border-outline-variant px-3.5 py-3 text-start',
      'transition-[background-color,border-color] motion-150 ease-standard hover:bg-row-hover',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--mz-focus-ring-color)',
      'has-checked:border-tone has-checked:bg-row-selected has-disabled:pointer-events-none has-disabled:opacity-50',
    ],
    choiceLabel: 'flex items-center justify-between gap-2 text-xs font-medium',
    choiceCheck: 'text-tone opacity-0 [--mz-icon-size:1rem] group-has-checked/choice:opacity-100',
    choiceDetail: 'text-[0.6875rem] text-on-surface-variant tabular-nums',
    summary: 'flex min-w-0 flex-col gap-5 text-on-surface',
    summaryTitle: 'text-xs font-medium text-on-surface-variant',
    total: 'flex flex-wrap items-baseline gap-x-1 font-[family-name:var(--mz-font-display,var(--font-sans))]',
    currency: 'self-start text-xl font-medium',
    amount: 'text-4xl font-medium tracking-tight tabular-nums',
    unit: 'font-sans text-xs text-on-surface-variant',
    detail: 'text-[0.6875rem] text-on-surface-variant',
    lines: 'flex flex-col gap-2.5 border-t border-(--mz-pricing-line) pt-4 text-xs',
    line: 'flex items-start justify-between gap-4',
    lineLabel: 'flex min-w-0 flex-col',
    lineDetail: 'text-[0.6875rem] text-on-surface-variant',
    lineAmount: 'shrink-0 tabular-nums',
    yearly: 'flex items-baseline justify-between gap-4 text-xs text-on-surface-variant',
    actions: 'mt-auto flex flex-col gap-2 pt-2',
    info: 'ms-1 inline-flex size-4 translate-y-0.5 cursor-help items-center justify-center rounded-full align-baseline text-on-surface-variant [--mz-icon-size:0.875rem] hover:text-on-surface focus-ring',
  },
  variants: {
    look: {
      lined: {
        frame: 'border-y border-(--mz-pricing-line)',
        main: 'p-6',
        summary: 'p-6',
        choice: 'rounded-xs',
      },
      plain: {
        frame: 'gap-12',
        choice: 'rounded-md',
      },
      cards: {
        frame: 'gap-4',
        main: 'rounded-lg border border-outline-variant bg-surface p-6 shadow-elevation-1',
        summary: 'rounded-lg border border-tone/30 bg-surface p-6 shadow-elevation-2',
        choice: 'rounded-lg',
      },
      contrast: {
        frame: 'overflow-clip rounded-lg border-2 border-on-surface',
        main: 'p-7',
        summary: 'bg-surface-container-lowest p-7',
        amount: 'text-5xl font-semibold',
        choice: 'rounded-sm border-2 has-checked:border-on-surface',
        choiceCheck: 'text-on-surface',
        fieldLabel: 'font-semibold',
      },
      soft: {
        frame: 'gap-5',
        main: 'rounded-2xl bg-tone/4 p-7 ring-1 ring-tone/10',
        summary: 'rounded-2xl bg-linear-to-b from-tone/14 to-tone/3 p-7 ring-1 ring-tone/25',
        choice: 'rounded-2xl border-tone/15',
        lines: 'border-tone/15',
      },
    },
    layout: {
      sidebar: {
        frame: '@3xl/calc:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]',
        summary: '@3xl/calc:sticky @3xl/calc:top-(--mz-pricing-sticky-top,0px) @3xl/calc:self-start',
      },
      inline: {
        fields: '@2xl/calc:grid-cols-2',
        summary: '@2xl/calc:flex-row @2xl/calc:flex-wrap @2xl/calc:items-end @2xl/calc:justify-between',
        lines: '@2xl/calc:basis-full @2xl/calc:order-last',
        actions: 'mt-0 pt-0 @2xl/calc:flex-row',
      },
    },
  },
  compoundVariants: [
    {
      look: 'lined',
      layout: 'sidebar',
      class: { summary: '@3xl/calc:self-stretch @3xl/calc:border-s @3xl/calc:border-(--mz-pricing-line) border-t border-(--mz-pricing-line) @3xl/calc:border-t-0' },
    },
    {
      look: 'lined',
      layout: 'inline',
      class: { summary: 'border-t border-(--mz-pricing-line)' },
    },
    {
      look: 'plain',
      layout: 'inline',
      class: { summary: 'border-t border-outline-variant pt-6' },
    },
    {
      look: 'contrast',
      layout: 'sidebar',
      class: { summary: '@3xl/calc:self-stretch' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'sidebar',
  },
})
