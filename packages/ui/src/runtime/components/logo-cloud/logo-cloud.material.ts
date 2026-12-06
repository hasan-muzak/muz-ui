import { tv } from '../../utils/tv'

const DIVIDER = 'shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)]'

/**
 * Logos of customers, partners or backers: in a row after a label, in cells, as case studies,
 * or moving in a marquee. Grey until the pointer is on one, so a wall of brand colours does not
 * shout over the page.
 */
export const logoCloudMaterial = tv({
  slots: {
    root: '@container relative min-w-0 text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))] [--mz-cell-pad:1.5rem] [--mz-logo-h:1.75rem]',
    header: 'mb-8 flex max-w-2xl min-w-0 flex-col gap-2 @4xl:mb-12',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl/tight font-medium tracking-tight text-balance @2xl:text-3xl/tight',
    description: 'text-sm/6 text-on-surface-variant',
    bar: 'flex min-w-0 flex-col',
    label: 'text-sm/5 text-pretty text-on-surface-variant',
    frame: 'relative min-w-0 grow self-stretch',
    grid: 'grid min-w-0',
    rows: 'flex min-w-0 flex-col',
    item: 'group/logo relative flex min-w-0 shrink-0 items-center justify-center outline-none',
    link: 'absolute inset-0 z-1 rounded-[inherit] focus-ring',
    logo: [
      'flex shrink-0 items-center text-on-surface-variant transition-[filter,opacity,color] motion-200 ease-standard',
      '[&>:is(svg,img)]:h-(--mz-logo-h) [&>:is(svg,img)]:w-auto [&>:is(svg,img)]:max-w-full',
      'group-hover/logo:text-on-surface group-has-focus-visible/logo:text-on-surface',
    ],
    name: 'text-lg/none font-semibold tracking-tight whitespace-nowrap',
    note: 'text-sm/5 text-pretty text-on-surface-variant',
    arrow: 'absolute end-3 top-3 text-on-surface-variant opacity-0 transition-opacity motion-200 group-hover/logo:opacity-100 [--mz-icon-size:0.875rem] rtl:-scale-x-100',
  },
  variants: {
    look: {
      lined: {
        grid: 'overflow-clip',
        item: DIVIDER,
      },
      plain: {
        bar: 'items-center gap-6',
        label: 'text-center',
        grid: 'gap-x-12 gap-y-10',
      },
      cards: {
        bar: 'items-center gap-6',
        label: 'text-center',
        grid: 'gap-3',
        item: 'rounded-xl border border-outline-variant/60 bg-surface shadow-elevation-1',
      },
      contrast: {
        root: 'bg-background px-6 py-12 [--mz-card-bg:var(--mz-color-background)] @2xl:px-12',
        grid: 'overflow-clip',
        item: DIVIDER,
        name: 'text-xl/none',
      },
      soft: {
        bar: 'items-center gap-6',
        label: 'text-center',
        grid: 'gap-3',
        item: 'rounded-pill bg-tone-tint',
        logo: 'text-tone',
      },
    },
    layout: {
      row: {
        grid: 'grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]',
        item: 'h-20 px-6',
      },
      grid: {
        item: 'h-24 px-6',
      },
      list: {
        item: 'flex-col items-start justify-start gap-3 p-(--mz-cell-pad) text-start',
        name: 'text-sm font-medium text-on-surface',
      },
    },
    marquee: {
      true: {
        item: 'h-20 px-8',
      },
    },
    monochrome: {
      true: {
        logo: 'opacity-70 grayscale group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-has-focus-visible/logo:opacity-100 group-has-focus-visible/logo:grayscale-0',
      },
    },
    bordered: {
      true: { frame: 'border border-(--mz-cell-line)' },
    },
  },
  compoundVariants: [
    // A row in lines: the label is the first cell, and above the logos on a narrow container.
    {
      layout: 'row',
      look: ['lined', 'contrast'],
      class: {
        bar: '@3xl:flex-row',
        label: 'flex items-center px-(--mz-cell-pad) py-4 shadow-[0_1px_0_0_var(--mz-cell-line)] @3xl:w-52 @3xl:shrink-0 @3xl:py-0 @3xl:shadow-[1px_0_0_0_var(--mz-cell-line)]',
      },
    },
    {
      layout: ['grid', 'list'],
      look: ['lined', 'contrast'],
      class: { label: 'px-(--mz-cell-pad) pb-4' },
    },
    {
      layout: 'row',
      look: 'plain',
      class: { grid: 'flex flex-wrap items-center justify-center', item: 'h-12 px-0' },
    },
    {
      layout: 'list',
      look: ['cards'],
      class: { item: 'rounded-2xl' },
    },
    {
      layout: 'list',
      look: ['soft'],
      class: { item: 'rounded-3xl bg-radial-[at_top_left] from-tone/14 to-tone/4' },
    },
    {
      layout: 'list',
      look: 'plain',
      class: { grid: 'gap-y-10', item: 'p-0' },
    },
    {
      layout: ['grid', 'list'],
      look: ['plain', 'cards', 'soft'],
      class: { bar: 'items-stretch', label: 'text-start' },
    },
    // The marquee's logos sit between lines of their own, without a gap.
    {
      marquee: true,
      look: ['lined', 'contrast'],
      class: { item: 'w-44 shadow-[1px_0_0_0_var(--mz-cell-line)]', rows: '[&>*+*]:shadow-[0_-1px_0_0_var(--mz-cell-line)]' },
    },
    {
      marquee: true,
      look: ['cards', 'soft'],
      class: { item: 'h-16', rows: 'gap-3 py-2' },
    },
    {
      marquee: true,
      look: 'plain',
      class: { item: 'h-12 px-0', rows: 'gap-6' },
    },
    {
      marquee: true,
      look: ['plain', 'cards', 'soft'],
      class: { bar: 'items-stretch' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'row',
    monochrome: true,
  },
})
