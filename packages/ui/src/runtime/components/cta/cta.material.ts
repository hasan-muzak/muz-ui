import { tv } from '../../utils/tv'

/**
 * The closing call to action of a landing page: a title, a line, buttons or a field, on a band
 * with a pattern behind it.
 */
export const ctaMaterial = tv({
  slots: {
    root: '@container relative isolate min-w-0 overflow-clip text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
    pattern: 'pointer-events-none absolute inset-0 -z-1',
    content: 'relative grid min-w-0 grid-cols-1 gap-8 px-6 py-14 @2xl:px-12 @2xl:py-20',
    text: 'flex min-w-0 flex-col gap-3',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-3xl/tight font-medium tracking-tight text-balance @2xl:text-4xl/tight',
    description: 'max-w-xl text-sm/6 text-pretty text-on-surface-variant @2xl:text-base/7',
    actions: 'flex flex-wrap items-center gap-3',
    form: 'flex w-full max-w-md flex-col gap-2',
    note: 'text-xs text-on-surface-variant',
    aside: 'relative min-w-0',
  },
  variants: {
    look: {
      lined: {},
      plain: { content: 'px-0' },
      cards: { root: 'rounded-3xl border border-outline-variant/60 bg-surface shadow-elevation-2' },
      contrast: {
        root: 'bg-background [--mz-card-bg:var(--mz-color-background)]',
        title: '@2xl:text-5xl/tight',
      },
      soft: { root: 'rounded-4xl bg-radial-[at_top] from-tone/22 to-tone/5' },
    },
    layout: {
      centered: {
        content: 'justify-items-center text-center',
        text: 'items-center',
        actions: 'justify-center',
        form: 'items-center',
      },
      split: {
        content: '@3xl:grid-cols-2 @3xl:items-center @3xl:gap-12',
      },
      inline: {
        content: 'py-10 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-center @2xl:py-12',
        title: 'text-2xl/tight @2xl:text-3xl/tight',
        form: '@3xl:min-w-80',
      },
    },
    pattern: {
      dots: { pattern: 'bg-[radial-gradient(var(--mz-cell-line)_1px,transparent_1px)] bg-size-[1rem_1rem] mask-radial-from-20% mask-radial-to-80%' },
      grid: { pattern: 'bg-[linear-gradient(var(--mz-cell-line)_1px,transparent_1px),linear-gradient(90deg,var(--mz-cell-line)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-radial-from-10% mask-radial-to-75%' },
      glow: { pattern: 'bg-radial-[at_50%_120%] from-tone/30 via-tone/8 via-40% to-transparent to-70%' },
      none: { pattern: 'hidden' },
    },
  },
  defaultVariants: {
    look: 'lined',
    layout: 'centered',
    pattern: 'none',
  },
})
