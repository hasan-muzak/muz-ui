import { tv } from '../../utils/tv'

/**
 * Big figures in cells, for a landing page. The look decides the cells: lines between them,
 * whitespace, floating cards, a dark band or tinted cards. Figures are in the display face.
 */
export const statsMaterial = tv({
  slots: {
    root: '@container relative min-w-0 text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))] [--mz-cell-pad:1.5rem]',
    layout: 'grid min-w-0 gap-8',
    header: 'flex max-w-2xl min-w-0 flex-col gap-2',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl/tight font-medium tracking-tight text-balance @2xl:text-3xl/tight',
    description: 'text-sm/6 text-on-surface-variant',
    frame: 'relative min-w-0',
    grid: 'grid min-w-0',
    item: 'relative flex min-w-0 flex-col gap-1',
    icon: 'mb-3 flex size-9 items-center justify-center text-tone [--mz-icon-size:1.125rem]',
    value: 'order-first font-[family-name:var(--mz-font-display,var(--font-sans))] text-4xl/none font-medium tracking-tight tabular-nums @4xl:text-5xl/none',
    unit: 'ms-0.5 text-[0.5em] font-normal text-on-surface-variant',
    label: 'mt-2 text-sm font-medium',
    note: 'text-xs/5 text-on-surface-variant',
  },
  variants: {
    look: {
      lined: {
        header: 'px-(--mz-cell-pad)',
        grid: 'overflow-clip',
        item: 'p-(--mz-cell-pad) shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)] @4xl:py-8',
        icon: 'rounded-xs border border-(--mz-cell-line)',
      },
      plain: {
        grid: 'gap-x-10 gap-y-12',
        icon: 'size-auto',
      },
      cards: {
        grid: 'gap-3 @2xl:gap-4',
        item: 'rounded-xl border border-outline-variant/60 bg-surface p-(--mz-cell-pad) shadow-elevation-1',
        icon: 'rounded-md bg-tone-tint',
      },
      contrast: {
        root: 'bg-background px-6 py-12 [--mz-card-bg:var(--mz-color-background)] @2xl:px-12 @2xl:py-16',
        header: 'px-(--mz-cell-pad)',
        title: '@2xl:text-4xl/tight',
        grid: 'overflow-clip',
        item: 'p-(--mz-cell-pad) shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)]',
        value: 'text-5xl/none @4xl:text-6xl/none',
        icon: 'rounded-xs border border-(--mz-cell-line)',
      },
      soft: {
        grid: 'gap-3 @2xl:gap-4',
        item: 'rounded-3xl bg-radial-[at_top_left] from-tone/14 to-tone/4 p-(--mz-cell-pad)',
        icon: 'rounded-pill bg-linear-to-br from-tone to-tone/60 text-on-tone',
        value: 'text-tone',
      },
    },
    layout: {
      row: {},
      aside: {
        layout: '@4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @4xl:items-start @4xl:gap-12',
      },
    },
    centered: {
      true: {
        header: 'mx-auto items-center text-center',
        item: 'items-center text-center',
      },
    },
    bordered: {
      true: { frame: 'border border-(--mz-cell-line)' },
    },
  },
  compoundVariants: [
    // Beside the heading the figures need no air above them.
    {
      layout: 'aside',
      look: ['lined', 'contrast'],
      class: { header: 'pt-(--mz-cell-pad)' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'row',
  },
})
