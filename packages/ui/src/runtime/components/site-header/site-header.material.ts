import { tv } from '../../utils/tv'

/**
 * The header of a marketing site. Material has no such thing, so it is made of Material's
 * parts: the top app bar's height, list rows for the links of a menu, a card for the featured
 * one, and the library's light hover rows. `--mz-site-line` is the line of the landing frame
 * (`--mz-frame-line`), so the header's lines and the frame's are one.
 */
export const siteHeaderMaterial = tv({
  slots: {
    root: [
      '@container/site z-40 w-full text-on-surface [--mz-site-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
      'transition-[translate] motion-300 ease-standard focus-within:translate-y-0',
    ],
    announcement: 'grid grid-rows-[1fr] text-xs',
    announcementInner: 'relative flex min-h-11 items-center justify-center gap-2 overflow-hidden px-12 py-1.5 text-center',
    announcementBadge: 'shrink-0 rounded-pill bg-tone px-2 py-px text-[0.6875rem]/4 font-medium text-on-tone',
    announcementText: 'min-w-0 [--mz-icon-size:1rem]',
    announcementLink: 'inline-flex items-center gap-1 rounded-xs font-medium underline-offset-4 focus-ring hover:underline [--mz-icon-size:0.875rem]',
    announcementClose: 'absolute end-2 top-1/2 -translate-y-1/2',
    shell: '',
    bar: 'relative isolate transition-[background-color,box-shadow,border-color] motion-200 ease-standard',
    tint: 'pointer-events-none absolute inset-0 -z-10 hidden rounded-[inherit]',
    container: 'relative mx-auto w-full border-x border-transparent',
    brand: [
      'flex shrink-0 items-center gap-2 self-center rounded-sm text-sm font-semibold tracking-tight text-on-surface focus-ring [--mz-icon-size:1.25rem]',
      'font-[family-name:var(--mz-font-display,var(--font-sans))]',
    ],
    navArea: 'items-stretch',
    list: 'flex h-full items-center gap-0.5',
    trigger: [
      'group/trigger relative inline-flex cursor-pointer items-center gap-1 font-medium whitespace-nowrap text-on-surface-variant select-none',
      'focus-ring transition-colors motion-150 hover:bg-row-hover hover:text-on-surface',
      'data-[state=open]:bg-row-selected data-[state=open]:text-on-surface current:bg-row-selected current:text-on-surface',
    ],
    chevron: '-me-1 transition-transform motion-200 ease-standard group-data-[state=open]/trigger:rotate-180 [--mz-icon-size:1rem]',
    badge: 'rounded-pill bg-tone-tint px-1.5 text-[0.625rem]/4 font-medium text-tone',
    indicator: 'absolute bottom-0 left-0 z-1 hidden w-(--reka-navigation-menu-indicator-size) translate-x-(--reka-navigation-menu-indicator-position) transition-[width,translate] motion-250 ease-standard data-[state=hidden]:animate-fade-out data-[state=visible]:animate-fade-in',
    viewport: [
      'absolute z-10 h-(--reka-navigation-menu-viewport-height) w-(--reka-navigation-menu-viewport-width) origin-top overflow-hidden text-on-surface',
      'transition-[left,width,height] motion-300 ease-emphasized [--mz-card-bg:var(--mz-color-surface-bright)]',
      '[--mz-shift-y:-0.375rem] data-[state=closed]:animate-shift-out data-[state=open]:animate-shift-in',
    ],
    panel: [
      'absolute top-0 left-0 flex w-max flex-col [--mz-shift-y:0]',
      'data-[motion=from-end]:[--mz-shift-x:2.5rem] data-[motion=from-start]:[--mz-shift-x:-2.5rem] data-[motion=to-end]:[--mz-shift-x:2.5rem] data-[motion=to-start]:[--mz-shift-x:-2.5rem]',
      'data-[motion^=from-]:animate-shift-in data-[motion^=to-]:animate-shift-out',
    ],
    body: '',
    group: 'flex min-w-0 flex-col',
    groupLabel: 'px-2.5 pt-1 pb-1.5 text-[0.6875rem]/4 font-medium text-muted',
    groupLinks: 'flex flex-col gap-0.5',
    panelLink: [
      'group/link relative flex min-w-0 items-start gap-3 rounded-md px-2.5 py-2 text-start',
      'focus-ring transition-colors motion-150 hover:bg-row-hover current:bg-row-selected',
    ],
    panelIcon: 'flex size-7 shrink-0 items-center justify-center rounded-md text-on-surface-variant transition-colors motion-150 group-hover/link:text-on-surface [--mz-icon-size:1rem]',
    panelText: 'flex min-w-0 flex-col gap-0.5',
    panelTitle: 'flex items-center gap-1.5 text-xs/4 font-medium text-on-surface [--mz-icon-size:0.875rem]',
    panelDescription: 'text-[0.6875rem]/4 text-on-surface-variant',
    featured: 'group/featured relative flex min-h-44 w-60 shrink-0 flex-col justify-end gap-1.5 overflow-hidden p-4 text-start focus-ring',
    featuredMedia: 'mb-2 aspect-video w-full rounded-sm object-cover',
    featuredIcon: 'mb-auto flex size-9 items-center justify-center rounded-md bg-tone text-on-tone [--mz-icon-size:1.125rem]',
    featuredTitle: 'text-sm/5 font-semibold text-balance',
    featuredDescription: 'text-[0.6875rem]/4 opacity-75',
    featuredLabel: 'mt-1 inline-flex items-center gap-1 text-xs font-medium [--mz-icon-size:0.875rem] *:transition-transform *:motion-200 group-hover/featured:*:translate-x-0.5',
    footer: 'flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5 text-xs',
    footerLabel: 'text-on-surface-variant',
    footerLink: 'inline-flex items-center gap-1 rounded-xs font-medium text-on-surface focus-ring transition-colors motion-150 hover:text-tone [--mz-icon-size:0.875rem]',
    end: 'flex items-center gap-2 self-center',
    actions: 'hidden items-center gap-2',
    narrowActions: 'flex items-center gap-2',
    menu: '-me-1.5',
    // Where the rails cross the line under the bar: the frame's marks (`frame-mark-*`).
    mark: 'pointer-events-none absolute top-full z-1 hidden',
  },
  variants: {
    look: {
      lined: {
        bar: 'border-b border-(--mz-site-line)',
        container: 'border-x border-(--mz-site-line)',
        mark: 'block',
        trigger: 'rounded-sm',
        indicator: 'block -bottom-px h-px bg-on-surface',
        viewport: 'rounded-none border border-t-0 border-(--mz-site-line) bg-background shadow-elevation-1',
        groupLabel: 'font-mono text-[0.625rem] tracking-widest uppercase',
        panelLink: 'rounded-sm',
        panelIcon: 'rounded-xs border border-(--mz-site-line)',
        featured: 'bg-surface-container',
        footer: 'border-t border-(--mz-site-line) font-mono text-[0.625rem] tracking-widest uppercase',
        announcement: 'border-b border-(--mz-site-line) bg-background',
        announcementBadge: 'rounded-xs border border-(--mz-site-line) bg-transparent font-mono text-[0.625rem] tracking-widest text-on-surface uppercase',
      },
      plain: {
        trigger: 'rounded-md',
        viewport: 'rounded-lg bg-surface-bright shadow-elevation-2',
        panelIcon: 'size-5 rounded-none',
        featured: 'rounded-md bg-surface-container',
        footer: 'bg-background',
        announcement: 'bg-surface-container',
      },
      cards: {
        bar: 'rounded-xl border border-outline-variant/70 bg-surface shadow-elevation-1',
        trigger: 'rounded-md',
        viewport: 'rounded-xl border border-outline-variant/70 bg-surface-bright shadow-elevation-3',
        panelIcon: 'bg-surface-container text-on-surface',
        featured: 'm-1 rounded-lg bg-surface-container',
        footer: 'bg-background',
        announcement: 'bg-surface-container',
      },
      contrast: {
        bar: 'border-b border-outline-variant bg-surface-container-lowest',
        brand: 'text-base font-bold',
        trigger: 'rounded-md font-semibold text-on-surface/80',
        indicator: 'block -bottom-px h-0.5 bg-on-surface',
        viewport: 'rounded-lg border border-outline-variant bg-surface-container-lowest shadow-elevation-3 [--mz-card-bg:var(--mz-color-surface-container-lowest)]',
        panelTitle: 'font-semibold',
        panelIcon: 'bg-surface-container-high text-on-surface',
        featured: 'm-1 rounded-md bg-primary text-on-primary',
        featuredIcon: 'bg-on-primary text-primary',
        footer: 'border-t border-outline-variant',
        announcement: 'bg-primary font-medium text-on-primary',
        announcementBadge: 'bg-on-primary text-primary',
      },
      soft: {
        bar: 'rounded-pill border border-tone/15 bg-surface shadow-elevation-1',
        tint: 'block bg-linear-to-r from-tone/10 via-tone/3 to-tone/10',
        trigger: 'rounded-pill',
        viewport: 'rounded-2xl border border-tone/15 bg-surface-bright shadow-elevation-3',
        panel: 'bg-linear-to-b from-tone/6 to-transparent to-60%',
        panelLink: 'rounded-xl',
        panelIcon: 'rounded-full bg-tone-tint text-tone group-hover/link:text-tone',
        featured: 'm-1 rounded-xl bg-linear-to-br from-tone/20 via-tone/8 to-tone/3',
        featuredIcon: 'rounded-full',
        footer: 'bg-tone-tint',
        footerLink: 'rounded-pill',
        announcement: 'bg-tone-tint',
        announcementBadge: 'bg-tone text-on-tone',
      },
    },
    /** The kind of mark, the frame's. `none` draws none. */
    mark: {
      plus: { mark: 'frame-mark-plus' },
      square: { mark: 'frame-mark-square' },
      dot: { mark: 'frame-mark-dot' },
      circle: { mark: 'frame-mark-circle' },
      diamond: { mark: 'frame-mark-diamond' },
      none: { mark: 'invisible' },
    },
    /** The bar stands away from the page's edges. */
    detached: {
      true: {
        shell: 'pointer-events-none px-3 pt-3',
        bar: 'pointer-events-auto mx-auto max-w-[var(--mz-page-width,75rem)]',
        container: 'border-x-0 px-[calc(var(--mz-page-gutter,1.5rem)-0.75rem)]',
      },
      // The frame's column: as wide as the page plus its two rails, so the rails go on into the bar.
      false: {
        container: 'w-[calc(100%_-_2*var(--mz-page-margin,0px))] max-w-[calc(var(--mz-page-width,75rem)_+_2px)] px-(--mz-page-gutter,1.5rem)',
      },
    },
    layout: {
      center: {
        container: 'grid grid-cols-[1fr_auto_1fr] gap-4',
        brand: 'col-start-1 justify-self-start',
        navArea: 'col-start-2 justify-center',
        end: 'col-start-3 justify-self-end',
      },
      start: {
        container: 'flex gap-6',
        end: 'ms-auto',
      },
      split: {
        container: 'grid grid-cols-[1fr_auto_1fr] gap-4',
        brand: 'col-start-2 row-start-1',
        navArea: 'col-start-1 row-start-1 justify-start',
        end: 'col-start-3 row-start-1 justify-self-end',
      },
      pill: {
        shell: 'pointer-events-none px-3 pt-3',
        bar: 'pointer-events-auto mx-auto w-fit max-w-full',
        container: 'flex gap-4 border-x-0 px-2 ps-4',
        mark: 'hidden',
      },
    },
    size: {
      sm: {
        container: 'h-12',
        trigger: 'h-7 px-2.5 text-xs',
      },
      md: {
        container: 'h-14',
        trigger: 'h-9 px-3 text-xs',
      },
      lg: {
        container: 'h-16',
        trigger: 'h-9 px-3.5 text-sm',
        brand: 'text-base',
      },
    },
    /**
     * In an `MLandingFrame`. The section below draws the line under the bar, with its marks,
     * so the bar draws none at the top of the page; once the page moves it draws its own.
     */
    framed: {
      true: {},
    },
    /** Has a background: not `transparent`, or the page has scrolled. */
    filled: {
      true: {},
      false: {},
    },
    scrolled: {
      true: {},
    },
    blur: {
      true: {},
    },
    sticky: {
      true: { root: 'sticky top-[calc(var(--mz-site-announcement,0px)*-1)]' },
      false: { root: 'relative' },
    },
    /** Slid away while the page goes down. */
    away: {
      true: { root: '-translate-y-[calc(100%+1rem)]' },
    },
    collapse: {
      sm: {
        navArea: 'hidden @[40rem]/site:flex',
        actions: '@[40rem]/site:flex',
        narrowActions: '@[40rem]/site:hidden',
        menu: '@[40rem]/site:hidden',
      },
      md: {
        navArea: 'hidden @3xl/site:flex',
        actions: '@3xl/site:flex',
        narrowActions: '@3xl/site:hidden',
        menu: '@3xl/site:hidden',
      },
      lg: {
        navArea: 'hidden @5xl/site:flex',
        actions: '@5xl/site:flex',
        narrowActions: '@5xl/site:hidden',
        menu: '@5xl/site:hidden',
      },
      xl: {
        navArea: 'hidden @7xl/site:flex',
        actions: '@7xl/site:flex',
        narrowActions: '@7xl/site:hidden',
        menu: '@7xl/site:hidden',
      },
    },
    /** Where a menu opens: in the middle of the bar for every item, or under its own item. */
    menuAlign: {
      center: { viewport: 'left-[calc(50%_-_var(--reka-navigation-menu-viewport-width)/2)]' },
      trigger: { viewport: 'left-(--reka-navigation-menu-viewport-left)' },
    },
    /** What a menu holds. */
    kind: {
      list: {
        panel: 'min-w-52 p-1.5',
        body: 'flex flex-col gap-0.5',
        panelLink: 'items-center gap-2.5',
        panelIcon: 'size-5 rounded-none border-0 bg-transparent',
      },
      columns: {
        body: 'flex gap-3 p-3',
        group: 'w-56',
      },
      featured: {
        body: 'flex gap-2 p-2',
        group: 'w-[30rem]',
        groupLinks: 'grid grid-cols-2',
        featured: 'order-first',
      },
      grid: {
        body: 'grid w-[min(56rem,calc(100cqw-2.5rem))] grid-cols-3 gap-1 p-2',
        group: 'contents',
        groupLinks: 'contents',
        panelLink: 'flex-col gap-3 p-3.5',
        panelIcon: 'size-9 rounded-lg [--mz-icon-size:1.125rem]',
        featured: 'row-span-2 w-auto',
      },
    },
  },
  compoundVariants: [
    // Without a background, lined and plain show the page. With one, the page's colour,
    // see-through and blurred when `blur` is on.
    {
      look: ['lined', 'plain'],
      filled: true,
      class: { bar: 'bg-background' },
    },
    {
      look: ['lined', 'plain'],
      filled: true,
      blur: true,
      class: { bar: 'bg-background/92 backdrop-blur-lg' },
    },
    {
      look: 'plain',
      scrolled: true,
      class: { bar: 'shadow-elevation-1' },
    },
    {
      look: 'cards',
      scrolled: true,
      class: { bar: 'shadow-elevation-2' },
    },
    {
      look: 'cards',
      blur: true,
      class: { bar: 'bg-surface/85 backdrop-blur-md' },
    },
    {
      look: 'contrast',
      blur: true,
      scrolled: true,
      class: { bar: 'bg-surface-container-lowest/90 backdrop-blur-md' },
    },
    {
      look: 'soft',
      blur: true,
      class: { bar: 'bg-surface/70 backdrop-blur-xl' },
    },
    // In a frame the section below has the line; a line under the bar, beside it, was two.
    // Scrolled, the line is a shadow below the bar, where the section's was, so nothing moves.
    // The marks stay the bar's: it is above the section and would cover the upper half of its.
    {
      look: ['lined', 'contrast'],
      layout: ['center', 'start', 'split'],
      framed: true,
      class: { bar: 'border-b-0' },
    },
    // The frame's rails go on through a dark bar too.
    {
      look: 'contrast',
      layout: ['center', 'start', 'split'],
      framed: true,
      class: { container: 'border-(--mz-site-line)', mark: 'block' },
    },
    {
      look: ['lined', 'contrast'],
      layout: ['center', 'start', 'split'],
      framed: true,
      scrolled: true,
      class: { bar: 'shadow-[0_1px_0_var(--mz-site-line)]' },
    },
    // A pill is round in every look but the one with lines.
    {
      layout: 'pill',
      look: ['plain', 'contrast'],
      class: { bar: 'rounded-pill border border-outline-variant/70 bg-surface shadow-elevation-1' },
    },
    {
      layout: 'pill',
      look: 'contrast',
      class: { bar: 'border-outline-variant bg-surface-container-lowest' },
    },
    {
      layout: 'pill',
      look: 'cards',
      class: { bar: 'rounded-pill' },
    },
    {
      layout: 'pill',
      look: 'lined',
      class: { bar: 'rounded-md border border-(--mz-site-line) bg-background' },
    },
    {
      layout: 'pill',
      look: ['plain', 'cards', 'contrast', 'soft'],
      class: { trigger: 'rounded-pill' },
    },
    // Lined menus are cells with lines between them; links are not boxes.
    {
      look: 'lined',
      kind: ['columns', 'featured'],
      class: { body: 'gap-0 divide-x divide-(--mz-site-line) p-0', group: 'p-3', featured: 'm-0' },
    },
    {
      look: 'lined',
      kind: 'grid',
      class: {
        body: 'gap-0 overflow-clip p-0',
        panelLink: 'rounded-none shadow-[1px_0_0_0_var(--mz-site-line),0_1px_0_0_var(--mz-site-line)]',
        featured: 'shadow-[1px_0_0_0_var(--mz-site-line),0_1px_0_0_var(--mz-site-line)]',
      },
    },
    // In a plain list the icon is a glyph, not a box, except on a tile.
    {
      look: 'plain',
      kind: 'grid',
      class: { panelIcon: 'size-9 rounded-lg bg-surface-container' },
    },
    // Under a bar that has a line, a lined menu hangs from it; the others float below.
    {
      look: 'lined',
      layout: ['center', 'start', 'split'],
      class: { viewport: 'top-[calc(100%+1px)]' },
    },
    {
      look: 'lined',
      layout: 'pill',
      class: { viewport: 'top-[calc(100%+0.5rem)] border-t' },
    },
    {
      look: ['plain', 'contrast'],
      class: { viewport: 'top-[calc(100%+0.375rem)]' },
    },
    {
      look: ['cards', 'soft'],
      class: { viewport: 'top-[calc(100%+0.75rem)]' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'center',
    size: 'md',
    detached: false,
    filled: true,
    sticky: true,
    collapse: 'lg',
    menuAlign: 'center',
    kind: 'columns',
  },
})
