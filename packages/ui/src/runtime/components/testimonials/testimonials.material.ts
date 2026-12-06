import { tv } from '../../utils/tv'

const DIVIDER = 'relative z-1 shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)]'
const BIG_QUOTE = 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-xl/snug font-medium tracking-tight text-balance @3xl:text-3xl/snug'

/**
 * What customers say: quotes in cells, a wall of them, one big one, columns that move, or a
 * carousel. A quote with a platform is a post: the author on top, the platform's logo in the corner.
 */
export const testimonialsMaterial = tv({
  slots: {
    root: '@container relative min-w-0 text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))] [--mz-cell-pad:1.5rem]',
    header: 'mb-8 flex max-w-2xl min-w-0 flex-col gap-2 @4xl:mb-12',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl/tight font-medium tracking-tight text-balance @2xl:text-3xl/tight',
    description: 'text-sm/6 text-on-surface-variant',
    frame: 'relative min-w-0',
    grid: 'min-w-0',
    column: 'min-w-0',
    item: 'relative flex min-w-0 flex-col gap-4 text-on-surface',
    top: 'flex min-w-0 items-center gap-3',
    platform: 'ms-auto flex shrink-0 items-center text-on-surface [&>svg]:size-4',
    quote: 'text-sm/6 text-pretty',
    metric: 'flex flex-col gap-1',
    metricValue: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-3xl/none font-medium tracking-tight text-tone',
    metricLabel: 'text-xs text-on-surface-variant',
    media: 'relative min-w-0 overflow-clip rounded-lg [&>:is(img,video,iframe)]:block [&>:is(img,video,iframe)]:w-full',
    author: 'mt-auto flex min-w-0 items-center gap-3',
    who: 'flex min-w-0 flex-col',
    name: 'truncate text-sm/5 font-medium',
    role: 'truncate text-xs/4 text-on-surface-variant',
    logo: 'flex items-center text-on-surface [&>:is(svg,img)]:h-7 [&>:is(svg,img)]:w-auto',
    date: 'text-xs text-on-surface-variant',
    link: 'inline-flex w-fit items-center gap-1 rounded-xs text-sm font-medium text-tone underline-offset-4 focus-ring hover:underline [--mz-icon-size:1rem]',
    slides: 'flex min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scrollbar-none',
    slide: 'w-full shrink-0 snap-start',
    controls: 'mt-6 flex items-center justify-center gap-4',
    dots: 'flex items-center gap-2',
    dot: [
      'relative h-2 w-2 cursor-pointer rounded-pill bg-on-surface/20 transition-[width,background-color] motion-200 ease-standard focus-ring',
      'after:absolute after:-inset-2 hover:bg-on-surface/40 data-active:w-5 data-active:bg-on-surface',
    ],
  },
  variants: {
    look: {
      // The header lines up with the text in the cells, as in the feature grid and stats.
      lined: {
        header: 'px-(--mz-cell-pad)',
        grid: 'overflow-clip',
        item: `p-(--mz-cell-pad) ${DIVIDER}`,
      },
      plain: {
        grid: 'gap-x-10 gap-y-12',
      },
      cards: {
        grid: 'gap-4',
        item: 'rounded-2xl border border-outline-variant/60 bg-surface p-(--mz-cell-pad) shadow-elevation-1',
      },
      contrast: {
        root: 'bg-background px-6 py-12 [--mz-card-bg:var(--mz-color-background)] @2xl:px-12 @2xl:py-16',
        header: 'px-(--mz-cell-pad)',
        title: '@2xl:text-4xl/tight',
        grid: 'overflow-clip',
        item: `p-(--mz-cell-pad) ${DIVIDER}`,
      },
      soft: {
        grid: 'gap-4',
        item: 'rounded-3xl bg-radial-[at_top_left] from-tone/14 to-tone/4 p-(--mz-cell-pad)',
        metricValue: 'w-fit rounded-pill bg-tone-tint px-3 py-1.5 text-2xl/none',
      },
    },
    layout: {
      grid: { grid: 'grid' },
      masonry: { grid: 'gap-4', item: 'mb-4 break-inside-avoid' },
      single: {
        item: 'items-center gap-6 py-6 text-center @3xl:py-10',
        quote: BIG_QUOTE,
        author: 'mt-0 flex-col gap-2',
        who: 'items-center',
        metric: 'items-center',
      },
      marquee: { grid: 'grid gap-4', column: 'h-(--mz-marquee-h) motion-reduce:h-auto' },
      carousel: {
        item: 'h-full items-center gap-6 py-6 text-center @3xl:py-10',
        quote: BIG_QUOTE,
        author: 'mt-0 flex-col gap-2',
        who: 'items-center',
        metric: 'items-center',
      },
    },
    /** A post: the author on top. */
    post: {
      true: {},
      false: { quote: '[&>p]:before:content-[open-quote] [&>p]:after:content-[close-quote]' },
    },
    // Dark, with the page's colour coming in from a corner, so the cell belongs to the page.
    featured: {
      true: { item: 'z-0 bg-background bg-[radial-gradient(120%_120%_at_100%_0%,color-mix(in_srgb,var(--mz-tone)_34%,transparent),transparent_70%)]' },
    },
    /** The single quote has media beside it. */
    beside: {
      true: {
        item: '@3xl:grid @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:items-center @3xl:gap-x-10 @3xl:text-start',
        media: '@3xl:row-span-4 @3xl:self-stretch',
        author: '@3xl:flex-row @3xl:gap-3',
        who: '@3xl:items-start',
        metric: '@3xl:items-start',
      },
    },
    bordered: {
      true: { frame: 'border border-(--mz-cell-line)' },
    },
  },
  compoundVariants: [
    // A wall of quotes in lines: a rule between the columns and a line under each quote.
    {
      layout: 'masonry',
      look: ['lined', 'contrast'],
      class: { grid: 'gap-0 [column-rule:1px_solid_var(--mz-cell-line)]', item: 'mb-0 shadow-[0_1px_0_0_var(--mz-cell-line)]' },
    },
    {
      layout: 'masonry',
      look: 'plain',
      class: { grid: 'gap-10', item: 'mb-10' },
    },
    {
      layout: 'marquee',
      look: ['lined', 'contrast'],
      class: { grid: 'gap-0', column: 'shadow-[1px_0_0_0_var(--mz-cell-line)]', item: 'shadow-[0_1px_0_0_var(--mz-cell-line)]' },
    },
    {
      layout: 'marquee',
      look: 'plain',
      class: { grid: 'gap-10' },
    },
    // One quote has no neighbours to be divided from.
    {
      layout: ['single', 'carousel'],
      look: ['lined', 'contrast'],
      class: { item: 'shadow-none' },
    },
    {
      layout: ['single', 'carousel'],
      look: 'contrast',
      class: { quote: '@3xl:text-4xl/snug' },
    },
    {
      layout: ['single', 'carousel'],
      look: ['cards', 'soft'],
      class: { item: 'p-8 @3xl:p-12' },
    },
    {
      layout: 'carousel',
      look: ['cards', 'soft'],
      class: { slides: 'gap-4' },
    },
    {
      featured: true,
      look: 'plain',
      class: { item: 'rounded-xl p-(--mz-cell-pad)' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'grid',
    post: false,
  },
})
