import { tv } from '../../utils/tv'

/** Questions and answers in the Normal theme. PROVISIONAL; slots and variants as in Material. */
export const faqNormal = tv({
  slots: {
    root: '@container/faq w-full min-w-0 text-on-surface [--mz-pricing-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
    frame: 'grid min-w-0 gap-x-16 gap-y-8',
    header: 'flex min-w-0 flex-col gap-3',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-3xl font-semibold tracking-tight text-balance',
    description: 'max-w-prose text-sm text-on-surface-variant',
    aside: 'mt-3 flex flex-wrap gap-2',
    body: 'grid min-w-0 items-start gap-x-6 gap-y-3',
    accordion: '',
  },
  variants: {
    look: {
      lined: {
        accordion: 'rounded-none border-x-0 border-y border-(--mz-pricing-line)',
      },
      plain: {},
      cards: {},
      contrast: {
        title: 'text-4xl font-semibold',
        accordion: 'rounded-none border-x-0 border-y-2 border-on-surface',
      },
      soft: {},
    },
    layout: {
      stack: { frame: 'mx-auto max-w-3xl', header: 'items-center text-center' },
      columns: { body: '@3xl/faq:grid-cols-2' },
      side: {
        frame: '@3xl/faq:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
        header: '@3xl/faq:sticky @3xl/faq:top-(--mz-pricing-sticky-top,0px) @3xl/faq:self-start',
      },
    },
  },
  defaultVariants: {
    look: 'lined',
    layout: 'side',
  },
})
