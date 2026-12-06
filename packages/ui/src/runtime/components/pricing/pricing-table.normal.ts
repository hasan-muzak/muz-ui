import { tv } from '../../utils/tv'

/**
 * The comparison table in the Normal theme (PROVISIONAL, slots and variants as in Material): the
 * top, in five looks. `--mz-pricing-bg` is what the sticky header covers the rows with: the
 * card's or the page's colour unless a section sets it.
 */
export const pricingTableNormal = tv({
  slots: {
    root: [
      '@container/compare w-full min-w-0 text-on-surface',
      '[--mz-pricing-line:var(--mz-frame-line,var(--mz-color-outline-variant))] [--mz-pricing-bg:var(--mz-card-bg,var(--mz-color-background))]',
    ],
    picker: 'mb-4 flex justify-center @2xl/compare:hidden',
    pickerSwitch: 'inline-flex max-w-full flex-wrap justify-center gap-1 rounded-pill bg-surface-container p-1 text-xs',
    pickerOption: [
      'relative inline-flex h-7 cursor-pointer items-center rounded-pill px-3 font-medium whitespace-nowrap text-on-surface-variant select-none',
      'transition-[background-color,color] motion-150 ease-standard hover:text-on-surface',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--mz-focus-ring-color)',
      'has-checked:bg-surface has-checked:text-on-surface has-checked:shadow-elevation-1',
    ],
    table: 'w-full table-fixed border-separate border-spacing-0 text-xs',
    head: '',
    labelColumn: 'w-1/2 @2xl/compare:w-[30%]',
    planColumn: '@max-2xl/compare:data-off:w-0',
    // Sticky with the plans, so the rows do not show through beside them while they scroll.
    corner: 'sticky top-(--mz-pricing-sticky-top,0px) z-2 bg-(--mz-pricing-bg) p-0 align-bottom',
    cornerInner: 'px-4 pb-4 text-start text-sm font-medium',
    planCell: [
      'sticky top-(--mz-pricing-sticky-top,0px) z-2 bg-(--mz-pricing-bg) p-0 text-center align-bottom font-normal',
      '@max-2xl/compare:data-off:hidden',
    ],
    planInner: 'flex h-full flex-col items-center gap-2 px-3 py-4 text-on-surface',
    planName: 'flex items-center gap-1.5 text-sm font-medium [--mz-icon-size:1rem]',
    planPrice: 'flex flex-wrap items-baseline justify-center gap-x-0.5 font-[family-name:var(--mz-font-display,var(--font-sans))]',
    priceFrom: 'me-0.5 font-sans text-[0.6875rem] text-on-surface-variant',
    priceCurrency: 'text-sm font-medium',
    priceAmount: 'text-2xl font-medium tracking-tight tabular-nums',
    priceUnit: 'font-sans text-[0.6875rem] text-on-surface-variant',
    priceText: 'text-2xl font-medium tracking-tight',
    planCta: 'w-full max-w-48',
    section: '',
    sectionCell: 'px-4 pt-8 pb-2 text-start',
    sectionTitle: 'flex items-center gap-2 text-sm font-medium [--mz-icon-size:1rem]',
    sectionToggle: 'flex w-full cursor-pointer items-center gap-2 rounded-sm text-start text-sm font-medium focus-ring [--mz-icon-size:1rem]',
    sectionDescription: 'mt-1 text-xs font-normal text-on-surface-variant',
    row: 'transition-colors motion-150 hover:bg-row-hover',
    label: 'px-4 py-3 text-start align-top font-normal',
    labelText: 'text-on-surface',
    description: 'mt-0.5 block text-[0.6875rem] text-on-surface-variant',
    badge: 'ms-1.5 inline-flex h-4.5 items-center rounded-pill bg-tone-tint px-1.5 align-middle text-[0.625rem] font-medium text-tone',
    cell: 'px-3 py-3 text-center align-top tabular-nums @max-2xl/compare:data-off:hidden',
    check: 'text-tone [--mz-icon-size:1rem]',
    minus: 'text-on-surface-variant/50 [--mz-icon-size:1rem]',
    note: 'mt-0.5 block text-[0.6875rem] text-on-surface-variant',
    info: 'ms-1 inline-flex size-4 translate-y-0.5 cursor-help items-center justify-center rounded-full align-baseline text-on-surface-variant [--mz-icon-size:0.875rem] hover:text-on-surface focus-ring',
  },
  variants: {
    look: {
      lined: {
        planCell: 'border-b border-(--mz-pricing-line)',
        corner: 'border-b border-(--mz-pricing-line)',
        sectionCell: 'border-b border-(--mz-pricing-line)',
        label: 'border-b border-(--mz-pricing-line)',
        cell: 'border-b border-(--mz-pricing-line)',
      },
      plain: {
        sectionCell: 'pt-10',
        label: 'border-b border-outline-variant/50',
        cell: 'border-b border-outline-variant/50',
      },
      cards: {
        table: 'overflow-clip rounded-lg border border-outline-variant bg-surface shadow-elevation-1',
        planCell: 'border-b border-outline-variant bg-surface',
        corner: 'border-b border-outline-variant bg-surface',
        sectionCell: 'bg-surface-container-low py-2.5 pt-2.5',
        label: 'border-t border-outline-variant/60',
        cell: 'border-t border-outline-variant/60',
      },
      contrast: {
        planCell: 'border-b-2 border-on-surface',
        corner: 'border-b-2 border-on-surface',
        cornerInner: 'text-xl font-semibold',
        planName: 'text-base font-semibold',
        priceAmount: 'text-3xl font-semibold',
        priceText: 'text-3xl font-semibold',
        sectionCell: 'border-b-2 border-on-surface pt-10',
        sectionTitle: 'text-base font-semibold',
        sectionToggle: 'text-base font-semibold',
        label: 'border-b border-outline-variant',
        cell: 'border-b border-outline-variant',
        check: 'text-on-surface',
      },
      soft: {
        pickerSwitch: 'bg-tone-tint',
        pickerOption: 'has-checked:text-tone',
        planInner: 'rounded-t-2xl',
        sectionCell: 'pt-8',
        sectionTitle: 'text-tone',
        label: 'border-b border-tone/10',
        cell: 'border-b border-tone/10',
      },
    },
    highlight: {
      true: {},
      false: {},
    },
    open: {
      true: {},
      false: { row: 'hidden' },
    },
  },
  compoundVariants: [
    {
      look: ['lined', 'plain', 'cards'],
      highlight: true,
      class: { cell: 'bg-tone/3', planInner: 'bg-tone/3' },
    },
    {
      look: 'lined',
      highlight: true,
      class: { planInner: 'shadow-[inset_0_2px_0_0_var(--mz-tone)]' },
    },
    {
      look: 'contrast',
      highlight: true,
      class: { planInner: 'bg-surface-container-lowest text-on-surface', cell: 'font-semibold' },
    },
    {
      look: 'soft',
      highlight: true,
      class: { cell: 'bg-tone/6', planInner: 'bg-tone/10' },
    },
  ],
  defaultVariants: {
    look: 'lined',
  },
})
