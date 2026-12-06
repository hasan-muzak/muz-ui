import { tv } from '../../utils/tv'

/**
 * Normal theme. PROVISIONAL until its references arrive; slots and variants match Material.
 * The heading of a landing section: eyebrow, title, description, actions. Headlines are
 * larger than anywhere in the app (the page is read, not worked in) and set in
 * `--mz-font-display`; body text stays `text-sm` to `text-base`. Sizes follow the header's own
 * width, a container query, so a header in a narrow cell is smaller by itself.
 */
export const sectionHeaderNormal = tv({
  slots: {
    // A container cannot ask its own width, so the layout is on the box inside.
    root: 'w-full min-w-0 @container/header',
    inner: 'flex min-w-0 flex-col gap-5',
    lead: 'flex min-w-0 flex-col gap-4',
    eyebrow: 'inline-flex max-w-full items-center gap-2',
    title: 'max-w-4xl font-(family-name:--mz-font-display) text-balance text-on-surface',
    highlight: 'text-tone',
    body: 'flex min-w-0 flex-col gap-6',
    description: 'max-w-2xl text-pretty text-on-surface-variant',
    actions: 'flex flex-wrap items-center gap-2',
    bottom: 'min-w-0 pt-4',
  },
  variants: {
    look: {
      lined: {
        eyebrow: 'font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase before:h-3 before:w-0.5 before:bg-tone',
        title: 'font-medium tracking-tight',
      },
      plain: {
        eyebrow: 'text-xs font-medium text-tone',
        title: 'font-normal tracking-tight',
      },
      cards: {
        eyebrow: 'h-7 rounded-pill border border-outline-variant bg-surface px-3 text-xs font-medium shadow-elevation-1',
        title: 'font-medium tracking-tight',
      },
      contrast: {
        eyebrow: 'text-xs font-semibold tracking-[0.16em] uppercase',
        title: 'font-semibold tracking-tighter',
      },
      soft: {
        eyebrow: 'h-7 rounded-pill bg-tone-tint px-3 text-xs font-medium text-tone',
        title: 'font-medium tracking-tight',
      },
    },
    size: {
      sm: {
        title: 'text-2xl/tight @xl/header:text-3xl/tight',
        description: 'text-sm/6',
      },
      md: {
        title: 'text-3xl/tight @xl/header:text-4xl/tight',
        description: 'text-sm/6 @xl/header:text-base/7',
      },
      lg: {
        title: 'text-4xl/[1.1] @xl/header:text-5xl/[1.05]',
        description: 'text-base/7 @xl/header:text-lg/8',
      },
    },
    align: {
      start: { inner: 'items-start text-start', lead: 'items-start', body: 'items-start' },
      center: { inner: 'items-center text-center', lead: 'items-center', body: 'items-center' },
    },
    layout: {
      stack: {},
      split: { inner: 'grid items-start gap-x-12 @3xl/header:grid-cols-2 @3xl/header:items-end', bottom: '@3xl/header:col-span-2' },
    },
  },
  compoundVariants: [
    // A split header is read from the start side in both columns.
    {
      layout: 'split',
      align: 'center',
      class: { inner: 'items-start text-start', lead: 'items-start', body: 'items-start' },
    },
  ],
  defaultVariants: {
    size: 'md',
    align: 'start',
    layout: 'stack',
  },
})
