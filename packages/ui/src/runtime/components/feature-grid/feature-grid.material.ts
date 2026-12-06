import { tv } from '../../utils/tv'

/** A tab between lines: the open one is on the surface, with a bar of the tone at its start. */
const LINED_TAB = 'border-b border-(--mz-cell-line) first:border-t before:absolute before:inset-y-0 before:start-0 before:w-0.5 before:bg-tone before:opacity-0 data-active:bg-surface data-active:before:opacity-100'

/**
 * Features of a product in cells, for a landing page. The layout decides where the cells are,
 * the look what they are: lines between them, whitespace, cards, a dark band, tinted cards.
 */
export const featureGridMaterial = tv({
  slots: {
    root: '@container relative min-w-0 text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))] [--mz-cell-pad:1.5rem]',
    header: 'mb-8 flex max-w-2xl min-w-0 flex-col gap-2 @4xl:mb-12',
    title: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl/tight font-medium tracking-tight text-balance @2xl:text-3xl/tight',
    description: 'text-sm/6 text-on-surface-variant',
    frame: 'relative min-w-0',
    grid: 'grid min-w-0',
    item: 'relative flex min-w-0 flex-col text-on-surface',
    body: 'flex min-w-0 flex-col items-start gap-2',
    icon: 'mb-2 flex size-9 shrink-0 items-center justify-center text-tone [--mz-icon-size:1.125rem]',
    label: 'text-xs font-medium text-on-surface-variant',
    itemTitle: 'text-base/6 font-medium text-pretty',
    itemDescription: 'text-sm/6 text-pretty text-on-surface-variant',
    inline: 'text-sm/6 text-pretty text-on-surface-variant [&>:first-child]:inline [&>:first-child]:text-sm/6 [&>:first-child]:text-on-surface [&>:last-child]:inline',
    link: 'mt-1 inline-flex items-center gap-1 rounded-xs text-sm font-medium text-tone underline-offset-4 focus-ring hover:underline [--mz-icon-size:1rem]',
    media: 'relative min-w-0 overflow-clip [&>img]:block [&>img]:size-full [&>img]:object-cover',
    foot: 'flex min-w-0 flex-col items-start gap-2',
    // `showcase`: a list of tabs and the panel of the open one.
    showcase: 'grid min-w-0 items-stretch gap-4 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:gap-5',
    tabs: 'flex min-w-0 flex-col',
    tab: 'relative min-w-0',
    tabTrigger: 'flex w-full cursor-pointer items-center gap-3 py-4 text-start font-[family-name:var(--mz-font-display,var(--font-sans))] text-xl/7 tracking-tight text-on-surface-variant focus-ring motion-colors hover:text-on-surface data-[state=active]:text-on-surface [--mz-icon-size:1.25rem]',
    tabBody: 'flex min-w-0 flex-col items-start gap-3 pb-5 text-sm/6 text-pretty text-on-surface-variant',
    panel: 'relative min-h-64 min-w-0 overflow-clip @3xl:min-h-96 [&>img]:block [&>img]:size-full [&>img]:object-cover',
  },
  variants: {
    look: {
      lined: {
        header: 'px-(--mz-cell-pad)',
        grid: 'overflow-clip',
        item: 'z-1 shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)]',
        body: 'p-(--mz-cell-pad)',
        foot: 'p-(--mz-cell-pad)',
        icon: 'rounded-xs border border-(--mz-cell-line)',
        tab: LINED_TAB,
        tabTrigger: 'px-(--mz-cell-pad)',
        tabBody: 'px-(--mz-cell-pad)',
        panel: 'border border-(--mz-cell-line) bg-surface',
      },
      plain: {
        foot: 'mt-4',
        tab: 'border-b border-outline-variant',
        panel: 'rounded-xl bg-surface-container-low',
        grid: 'gap-x-10 gap-y-14',
        icon: 'size-auto',
        media: 'mt-5 rounded-xl',
      },
      cards: {
        grid: 'gap-3 @2xl:gap-4',
        item: 'overflow-clip rounded-2xl border border-outline-variant/60 bg-surface shadow-elevation-1',
        body: 'p-(--mz-cell-pad)',
        foot: 'p-(--mz-cell-pad)',
        icon: 'rounded-lg bg-tone-tint',
        tabs: 'gap-2',
        tab: 'rounded-xl border border-transparent data-active:border-outline-variant/60 data-active:bg-surface data-active:shadow-elevation-1',
        tabTrigger: 'px-(--mz-cell-pad)',
        tabBody: 'px-(--mz-cell-pad)',
        panel: 'rounded-2xl border border-outline-variant/60 bg-surface shadow-elevation-1',
      },
      contrast: {
        root: 'bg-background px-6 py-12 [--mz-card-bg:var(--mz-color-background)] @2xl:px-12 @2xl:py-16',
        header: 'px-(--mz-cell-pad)',
        title: '@2xl:text-4xl/tight',
        grid: 'overflow-clip',
        item: 'z-1 shadow-[1px_0_0_0_var(--mz-cell-line),0_1px_0_0_var(--mz-cell-line)]',
        body: 'p-(--mz-cell-pad)',
        foot: 'p-(--mz-cell-pad)',
        icon: 'rounded-xs border border-(--mz-cell-line)',
        itemTitle: 'text-lg/6',
        tab: LINED_TAB,
        tabTrigger: 'px-(--mz-cell-pad)',
        tabBody: 'px-(--mz-cell-pad)',
        panel: 'border border-(--mz-cell-line) bg-surface',
      },
      soft: {
        grid: 'gap-3 @2xl:gap-4',
        item: 'overflow-clip rounded-3xl bg-radial-[at_top_left] from-tone/14 to-tone/4',
        body: 'p-(--mz-cell-pad)',
        icon: 'rounded-pill bg-linear-to-br from-tone to-tone/60 text-on-tone shadow-elevation-1',
        label: 'rounded-pill bg-tone-tint px-2.5 py-0.5 text-tone',
        foot: 'p-(--mz-cell-pad)',
        tabs: 'gap-2',
        tab: 'rounded-2xl data-active:bg-tone/8',
        tabTrigger: 'px-(--mz-cell-pad)',
        tabBody: 'px-(--mz-cell-pad)',
        panel: 'rounded-3xl bg-radial-[at_top_left] from-tone/14 to-tone/4',
        media: 'mx-(--mz-cell-pad) mb-(--mz-cell-pad) rounded-2xl',
      },
    },
    layout: {
      grid: {
        media: 'mt-auto',
      },
      bento: {
        grid: 'grid-flow-dense @2xl:auto-rows-[minmax(13rem,auto)]',
        media: 'min-h-40 grow',
      },
      rows: {
        grid: 'grid-cols-1',
        item: '@3xl:grid @3xl:grid-cols-2 @3xl:items-center @3xl:[&:nth-child(even)>[data-mz-media]]:order-first',
        body: '@3xl:py-12',
        itemTitle: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-xl/7 tracking-tight @3xl:text-2xl/8',
        media: 'aspect-video',
      },
      showcase: {},
      list: {
        item: 'flex-row items-start gap-4',
        body: 'gap-1',
        icon: 'mb-0',
        itemTitle: 'text-sm/6',
      },
    },
    itemSize: {
      md: {},
      lg: { itemTitle: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-2xl/7 font-normal tracking-tight' },
    },
    centered: {
      true: {
        header: 'mx-auto items-center text-center',
        body: 'items-center text-center',
      },
    },
    // Dark, with the page's colour coming in from a corner, so the cell belongs to the page.
    featured: {
      true: { item: 'z-0 bg-background bg-[radial-gradient(120%_120%_at_100%_0%,color-mix(in_srgb,var(--mz-tone)_34%,transparent),transparent_70%)]' },
    },
    bordered: {
      true: { frame: 'border border-(--mz-cell-line)' },
    },
  },
  compoundVariants: [
    // A row is wide enough for more air.
    {
      layout: 'rows',
      look: 'plain',
      class: { grid: 'gap-y-16', item: '@3xl:gap-12' },
    },
    {
      layout: 'rows',
      look: ['cards', 'soft'],
      class: { media: '@3xl:m-(--mz-cell-pad)' },
    },
    // The icon of a list is beside the text, so the cell has the space instead of the text.
    {
      layout: 'list',
      look: ['lined', 'contrast', 'cards', 'soft'],
      class: { item: 'p-(--mz-cell-pad)', body: 'p-0' },
    },
    {
      layout: 'list',
      look: 'plain',
      class: { grid: 'gap-y-8' },
    },
    // Featured in a look without boxes needs a box to be dark in.
    {
      featured: true,
      look: 'plain',
      class: { item: 'rounded-xl', body: 'p-(--mz-cell-pad)', media: 'mx-(--mz-cell-pad) mb-(--mz-cell-pad)' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'grid',
  },
})
