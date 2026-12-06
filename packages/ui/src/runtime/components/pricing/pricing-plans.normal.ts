import { tv } from '../../utils/tv'

/**
 * Plans in the Normal theme: flat, bordered, smaller corners. PROVISIONAL until the references
 * for this theme arrive. Slots and variants are those of the Material recipe.
 */
export const pricingPlansNormal = tv({
  slots: {
    root: '@container/plans w-full min-w-0 text-on-surface [--mz-pricing-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
    toolbar: 'mb-8 flex',
    switch: 'relative inline-flex items-center gap-1 p-1 text-xs',
    option: [
      'relative inline-flex h-9 cursor-pointer items-center gap-2 px-4 font-medium whitespace-nowrap text-on-surface-variant select-none',
      'transition-[background-color,color,box-shadow] motion-150 ease-standard hover:text-on-surface',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--mz-focus-ring-color)',
      'has-checked:text-on-surface',
    ],
    optionBadge: 'inline-flex h-5 items-center rounded-pill bg-tone-tint px-2 text-[0.6875rem] font-medium text-tone',
    usage: 'grid items-center gap-x-8 gap-y-3 py-6 @3xl/plans:grid-cols-[14rem_minmax(0,1fr)]',
    usageLabel: 'text-xs font-medium',
    usageValue: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl font-medium text-tone tabular-nums',
    grid: 'grid grid-cols-1',
    plan: 'relative flex min-w-0 flex-col text-on-surface',
    head: 'flex min-w-0 flex-col gap-5',
    intro: 'flex min-w-0 flex-col gap-1.5',
    nameRow: 'flex flex-wrap items-center gap-x-2 gap-y-1',
    badge: 'inline-flex h-5 w-fit items-center rounded-pill bg-tone-tint px-2 text-[0.6875rem] font-medium text-tone',
    name: 'flex items-center gap-2 text-sm font-medium [--mz-icon-size:1rem]',
    description: 'text-xs text-on-surface-variant',
    priceBlock: 'flex min-w-0 flex-col gap-1',
    price: 'flex flex-wrap items-baseline font-[family-name:var(--mz-font-display,var(--font-sans))]',
    from: 'me-1 font-sans text-xs text-on-surface-variant',
    currency: 'mx-px self-start text-xl font-medium',
    amount: 'text-4xl font-semibold tracking-tight tabular-nums',
    unit: 'ms-1 font-sans text-xs text-on-surface-variant',
    priceText: 'text-4xl font-semibold tracking-tight',
    note: 'min-h-[1lh] text-[0.6875rem] text-on-surface-variant',
    includes: 'text-xs font-medium',
    cta: 'flex flex-col gap-2',
    body: 'flex min-w-0 flex-col gap-3',
    featuresTitle: 'text-xs font-medium',
    features: 'flex flex-col gap-2.5 text-xs',
    feature: 'flex min-w-0 items-start gap-2 break-inside-avoid',
    featureIcon: 'mt-px shrink-0 text-tone [--mz-icon-size:1rem]',
    featureLabel: 'min-w-0',
    info: 'ms-1 inline-flex size-4 translate-y-0.5 cursor-help items-center justify-center rounded-full align-baseline text-on-surface-variant [--mz-icon-size:0.875rem] hover:text-on-surface focus-ring',
    footer: 'mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-on-surface-variant',
  },
  variants: {
    look: {
      lined: {
        switch: 'rounded-sm border border-(--mz-pricing-line)',
        option: 'rounded-xs has-checked:bg-surface-container-high',
        usage: 'border-t border-(--mz-pricing-line) px-6',
        grid: 'overflow-clip border-y border-(--mz-pricing-line)',
        plan: 'p-6 shadow-[1px_0_0_0_var(--mz-pricing-line),0_1px_0_0_var(--mz-pricing-line)] forced-colors:border-e forced-colors:border-b',
        badge: 'rounded-xs',
        footer: 'mt-0 border-b border-(--mz-pricing-line) px-6 py-4',
      },
      plain: {
        switch: 'gap-4 p-0',
        option: 'h-7 px-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-pill after:bg-tone after:opacity-0 after:transition-opacity after:motion-150 has-checked:after:opacity-100',
        grid: 'gap-x-12 gap-y-14',
        plan: 'py-2',
        footer: 'mt-12',
      },
      cards: {
        switch: 'rounded-pill bg-surface-container',
        option: 'rounded-pill has-checked:bg-surface has-checked:shadow-elevation-1',
        usage: 'mb-4 rounded-lg border border-outline-variant bg-surface px-6 shadow-elevation-1',
        grid: 'gap-4',
        plan: 'rounded-lg border border-outline-variant bg-surface p-6 shadow-elevation-1',
        footer: 'mt-4 rounded-lg border border-outline-variant bg-surface px-6 py-4 shadow-elevation-1',
      },
      contrast: {
        switch: 'rounded-md border-2 border-on-surface',
        option: 'rounded-sm has-checked:bg-on-surface has-checked:text-surface',
        optionBadge: 'bg-tone text-on-tone in-has-checked:bg-surface in-has-checked:text-on-surface',
        usage: 'mb-4 border-y-2 border-on-surface',
        grid: 'gap-4',
        plan: 'rounded-lg border-2 border-on-surface bg-surface p-7',
        badge: 'rounded-sm bg-tone text-on-tone',
        name: 'text-base font-semibold',
        amount: 'text-5xl font-semibold',
        priceText: 'text-5xl font-semibold',
        usageValue: 'text-3xl font-semibold text-on-surface',
        footer: 'mt-4 rounded-lg bg-surface-container-lowest px-7 py-5 text-on-surface',
      },
      soft: {
        switch: 'rounded-pill bg-tone-tint',
        option: 'rounded-pill has-checked:bg-surface has-checked:text-tone has-checked:shadow-elevation-1',
        usage: 'mb-5 rounded-2xl bg-tone/4 px-7 ring-1 ring-tone/10',
        grid: 'gap-5',
        plan: 'isolate rounded-2xl bg-tone/3 p-7 ring-1 ring-tone/10',
        footer: 'mt-5 rounded-pill bg-tone/5 px-7 py-4 text-on-surface ring-1 ring-tone/10',
      },
    },
    layout: {
      // Every plan spans two rows of the grid, so names, prices and buttons line up across plans.
      grid: {
        grid: '@2xl/plans:grid-cols-2 @5xl/plans:grid-cols-(--mz-plan-columns)',
        plan: 'grid grid-rows-subgrid row-span-2 gap-y-6',
        cta: 'mt-auto',
      },
      spotlight: {
        plan: '@3xl/plans:grid @3xl/plans:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl/plans:gap-x-12 gap-y-6',
        features: '@xl/plans:block @xl/plans:columns-2 @xl/plans:gap-x-8 @xl/plans:[&>*]:mb-2.5',
        cta: 'mt-auto',
      },
      list: {
        plan: 'gap-y-4 @3xl/plans:grid @3xl/plans:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,2.4fr)_minmax(9rem,auto)] @3xl/plans:items-center @3xl/plans:gap-x-8',
        head: '@3xl/plans:contents',
        priceBlock: '@3xl/plans:order-2',
        body: '@3xl/plans:order-3',
        cta: '@3xl/plans:order-4',
        features: '@3xl/plans:flex-row @3xl/plans:flex-wrap @3xl/plans:gap-x-4 @3xl/plans:gap-y-1.5',
        amount: 'text-3xl',
        priceText: 'text-3xl',
      },
    },
    highlight: {
      true: {},
      false: {},
    },
    /** A plan with tiers that do not reach the use. */
    short: {
      true: { head: 'opacity-60', body: 'opacity-60' },
    },
    included: {
      false: { featureIcon: 'text-on-surface-variant/60', featureLabel: 'text-on-surface-variant' },
    },
    align: {
      start: { toolbar: 'justify-start' },
      center: { toolbar: 'justify-center' },
      end: { toolbar: 'justify-end' },
    },
  },
  compoundVariants: [
    {
      look: 'lined',
      highlight: true,
      class: { plan: 'bg-tone/4 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-tone' },
    },
    {
      look: 'cards',
      highlight: true,
      class: { plan: 'z-1 shadow-elevation-3 ring-2 ring-tone' },
    },
    // Taller than its neighbours where they stand side by side.
    {
      look: 'cards',
      highlight: true,
      layout: 'grid',
      class: { plan: '@5xl/plans:-my-3 @5xl/plans:py-9' },
    },
    {
      look: 'plain',
      highlight: true,
      class: { name: 'text-tone' },
    },
    // Inside a provider with the contrast scheme, so these roles are the dark ones.
    {
      look: 'contrast',
      highlight: true,
      class: { plan: 'border-transparent bg-surface-container-lowest shadow-elevation-3', badge: 'bg-on-surface text-surface' },
    },
    {
      look: 'soft',
      highlight: true,
      class: {
        plan: [
          'bg-linear-to-b from-tone/10 to-tone/2 ring-tone/25',
          'before:absolute before:-inset-3 before:-z-1 before:rounded-[inherit] before:bg-tone/10 before:blur-2xl',
        ],
      },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'grid',
    align: 'center',
  },
})
