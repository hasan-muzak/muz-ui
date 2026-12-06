import { tv } from '../../utils/tv'

const LINK = 'rounded-xs text-sm/6 text-on-surface-variant transition-colors motion-150 ease-standard focus-ring hover:text-on-surface'

/**
 * The footer of a website: brand, newsletter, columns of links, profiles, status, the legal
 * row, and the brand in giant letters at the bottom when asked.
 */
export const siteFooterMaterial = tv({
  slots: {
    root: '@container relative isolate min-w-0 overflow-clip text-on-surface [--mz-cell-line:var(--mz-frame-line,var(--mz-color-outline-variant))]',
    inner: 'relative min-w-0 px-6 py-12 @2xl:px-10',
    top: 'min-w-0',
    brand: 'flex min-w-0 flex-col items-start gap-4',
    home: 'flex items-center gap-2.5 rounded-xs focus-ring',
    logo: 'flex items-center text-on-surface [&>:is(svg,img)]:h-7 [&>:is(svg,img)]:w-auto',
    name: 'font-[family-name:var(--mz-font-display,var(--font-sans))] text-lg/none font-semibold tracking-tight',
    description: 'max-w-xs text-sm/6 text-pretty text-on-surface-variant',
    newsletter: 'flex w-full max-w-sm flex-col gap-2',
    newsletterTitle: 'text-sm font-medium',
    columns: 'grid min-w-0 grid-cols-2 gap-x-6 gap-y-10 @2xl:grid-cols-[repeat(var(--mz-footer-cols),minmax(0,1fr))]',
    column: 'flex min-w-0 flex-col gap-3',
    columnTitle: 'text-sm font-medium',
    links: 'flex flex-col gap-1.5',
    link: LINK,
    social: 'flex flex-wrap items-center gap-1',
    socialLink: [
      'flex size-8 items-center justify-center rounded-md text-on-surface-variant grayscale transition-[color,background-color,filter] motion-150 ease-standard focus-ring',
      'hover:bg-row-hover hover:text-on-surface hover:grayscale-0 [&>:is(svg,img)]:size-4 [--mz-icon-size:1.125rem]',
    ],
    bottom: 'mt-12 flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 pt-6',
    status: 'inline-flex h-7 items-center gap-2 rounded-pill border border-outline-variant px-3 text-xs text-on-surface-variant focus-ring',
    statusDot: 'size-2 shrink-0 rounded-full bg-tone ring-3 ring-tone/20',
    copyright: 'text-xs text-on-surface-variant',
    legal: 'flex flex-wrap items-center gap-x-4 gap-y-1',
    legalLink: `${LINK} text-xs/5`,
    settings: 'ms-auto flex flex-wrap items-center gap-2',
    scheme: 'inline-flex items-center gap-0.5 rounded-pill border border-outline-variant p-0.5',
    schemeButton: [
      'flex size-6 cursor-pointer items-center justify-center rounded-pill text-on-surface-variant focus-ring [--mz-icon-size:0.875rem]',
      'hover:bg-row-hover hover:text-on-surface aria-pressed:bg-row-selected aria-pressed:text-on-surface',
    ],
    wordmark: 'pointer-events-none -mt-4 overflow-clip select-none',
    wordmarkText: [
      'block translate-y-[22%] text-center font-[family-name:var(--mz-font-display,var(--font-sans))] text-[clamp(3.5rem,18cqw,18rem)] leading-[0.8] font-semibold tracking-tighter whitespace-nowrap',
      'bg-linear-to-b from-on-surface/16 to-on-surface/0 bg-clip-text text-transparent',
    ],
  },
  variants: {
    look: {
      lined: {
        bottom: 'border-t border-(--mz-cell-line)',
      },
      plain: {
        inner: 'px-0',
      },
      cards: {
        root: 'rounded-3xl border border-outline-variant/60 bg-surface shadow-elevation-1',
        bottom: 'border-t border-outline-variant/60',
      },
      contrast: {
        root: 'bg-background [--mz-card-bg:var(--mz-color-background)]',
        inner: 'py-16',
        bottom: 'border-t border-outline-variant',
        wordmarkText: 'from-on-surface/24',
      },
      soft: {
        root: 'rounded-4xl bg-radial-[at_50%_120%] from-tone/18 to-tone/4',
        socialLink: 'rounded-pill bg-tone-tint text-tone grayscale-0 hover:bg-tone-tint hover:text-tone',
        status: 'border-transparent bg-tone-tint',
        wordmarkText: 'from-tone/30 to-tone/0',
      },
    },
    layout: {
      columns: {
        top: 'grid gap-12 @4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @4xl:gap-16',
      },
      simple: {
        inner: 'py-8',
        top: 'flex flex-wrap items-center gap-x-10 gap-y-4',
        brand: 'flex-row flex-wrap items-center gap-x-6 gap-y-2',
        links: 'flex-row flex-wrap gap-x-6 gap-y-1',
        bottom: 'mt-6 border-t-0 pt-0',
      },
      centered: {
        top: 'flex flex-col items-center gap-8 text-center',
        brand: 'items-center',
        description: 'max-w-md',
        links: 'flex-row flex-wrap justify-center gap-x-6 gap-y-1',
        social: 'justify-center',
        bottom: 'flex-col justify-center text-center',
        legal: 'justify-center',
        settings: 'ms-0 justify-center',
      },
    },
  },
  compoundVariants: [
    // Columns in lines: a rule before each column.
    {
      layout: 'columns',
      look: ['lined', 'contrast'],
      class: { column: 'border-s border-(--mz-cell-line) ps-5' },
    },
    {
      layout: 'simple',
      look: ['lined', 'contrast', 'cards'],
      class: { top: 'border-b border-(--mz-cell-line) pb-6' },
    },
  ],
  defaultVariants: {
    look: 'lined',
    layout: 'columns',
  },
})
