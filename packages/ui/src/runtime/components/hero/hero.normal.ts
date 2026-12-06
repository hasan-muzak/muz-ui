import { tv } from '../../utils/tv'

/**
 * Normal theme. PROVISIONAL until its references arrive; slots and variants match Material.
 * The first band of a landing page. Its title is display type that follows the width of
 * the band (`cqi` of the section, between a floor and a ceiling in rem), so it is large on
 * a desktop and still fits a phone; the text under it stays `text-sm` to `text-base`.
 */
export const heroNormal = tv({
  slots: {
    root: '',
    inner: 'relative flex min-w-0 flex-col gap-12',
    text: 'relative flex min-w-0 flex-col gap-8',
    copy: 'flex min-w-0 flex-col gap-5',
    // Its own text colour: inherited, it would be the page's colour of the scheme outside the
    // dark band of `overlap` (dark text on the dark pill of `cards` and `lined`).
    announcement: 'group inline-flex max-w-full items-center gap-2 text-xs text-on-surface focus-ring transition-colors motion-150 ease-standard [--mz-icon-size:0.875rem]',
    title: 'max-w-5xl font-(family-name:--mz-font-display) text-balance text-on-surface',
    highlight: 'text-tone',
    description: 'max-w-xl text-sm/6 text-pretty text-on-surface-variant @xl/section:text-base/7',
    cta: 'flex min-w-0 flex-col gap-4',
    actions: 'flex flex-wrap items-center gap-2',
    form: 'w-full max-w-md',
    media: 'relative w-full min-w-0',
    logos: 'w-full min-w-0',
    shader: 'absolute inset-0',
    scrim: 'pointer-events-none absolute inset-0',
  },
  variants: {
    look: {
      lined: {
        announcement: 'h-7 rounded-sm border border-(--mz-frame-line) bg-surface px-3 font-mono text-[0.6875rem] tracking-[0.08em] uppercase',
        title: 'font-medium tracking-[-0.035em]',
      },
      plain: {
        announcement: 'text-on-surface-variant hover:text-on-surface',
        title: 'font-normal tracking-[-0.03em]',
      },
      cards: {
        announcement: 'h-7 rounded-pill bg-surface px-3 font-medium shadow-elevation-1',
        title: 'font-medium tracking-[-0.035em]',
      },
      contrast: {
        announcement: 'h-7 bg-inverse-surface px-3 font-semibold text-inverse-on-surface',
        title: 'font-semibold tracking-[-0.045em]',
        description: 'text-on-surface',
      },
      soft: {
        announcement: 'h-7 rounded-pill bg-tone-tint px-3 font-medium text-tone',
        title: 'font-medium tracking-[-0.03em]',
      },
    },
    layout: {
      centered: {
        inner: 'items-center',
        text: 'items-center text-center',
        copy: 'items-center',
        cta: 'items-center',
        actions: 'justify-center',
      },
      split: {
        inner: 'grid items-center @4xl/section:grid-cols-2',
        // Under both columns, not in the next cell.
        logos: '@4xl/section:col-span-2',
        text: 'items-start',
        copy: 'items-start',
        cta: 'items-start',
      },
      start: {
        inner: 'gap-14',
        text: 'grid items-end gap-8 @4xl/section:grid-cols-[minmax(0,1fr)_auto]',
        copy: 'items-start',
        cta: 'items-start @4xl/section:items-end',
      },
      // The text is on a band of its own scheme; the media reaches out of it, half in and half out.
      overlap: {
        inner: 'items-center gap-0 pb-(--mz-section-pad) [--mz-hero-overlap:8rem] max-sm:[--mz-hero-overlap:4rem]',
        text: [
          'z-2 items-center pt-[calc(var(--mz-section-pad)*1.25)] pb-[calc(var(--mz-hero-overlap)+3rem)] text-center',
          'before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-1 before:bg-background',
        ],
        copy: 'items-center',
        cta: 'items-center',
        actions: 'justify-center',
        media: 'z-2 -mt-(--mz-hero-overlap)',
        logos: 'pt-12',
      },
      minimal: {
        inner: 'gap-8',
        text: 'flex-row flex-wrap items-end justify-between gap-x-12 gap-y-6',
        copy: 'items-start gap-3',
        cta: 'items-start',
      },
    },
    size: {
      md: { title: 'text-[clamp(2rem,5cqi,3.25rem)] leading-[1.08]' },
      lg: { title: 'text-[clamp(2.5rem,7cqi,4.75rem)] leading-[1.04]' },
      xl: { title: 'text-[clamp(3rem,9.5cqi,7rem)] leading-[0.98]' },
    },
    mediaFrame: {
      true: {},
    },
    scrim: {
      none: { scrim: 'hidden' },
      fade: {},
      tint: { scrim: 'bg-background/60' },
    },
  },
  compoundVariants: [
    // Beside the media the title has half the room.
    {
      layout: 'split',
      size: 'lg',
      class: { title: 'text-[clamp(2.25rem,5cqi,4rem)] leading-[1.04]' },
    },
    {
      layout: 'split',
      size: 'xl',
      class: { title: 'text-[clamp(2.5rem,6.5cqi,5rem)] leading-[0.98]' },
    },
    {
      mediaFrame: true,
      look: 'lined',
      class: { media: 'overflow-hidden rounded-md border border-(--mz-frame-line) bg-surface' },
    },
    {
      mediaFrame: true,
      look: 'plain',
      class: { media: 'overflow-hidden rounded-xl border border-outline-variant bg-surface' },
    },
    {
      mediaFrame: true,
      look: 'cards',
      class: { media: 'overflow-hidden rounded-3xl bg-surface shadow-elevation-3' },
    },
    {
      mediaFrame: true,
      look: 'contrast',
      class: { media: 'overflow-hidden border border-on-surface bg-surface' },
    },
    {
      mediaFrame: true,
      look: 'soft',
      class: { media: 'overflow-hidden rounded-4xl bg-surface shadow-elevation-2 ring-8 ring-tone-tint' },
    },
    // The page's colour behind the text, fading out towards what is not text.
    {
      scrim: 'fade',
      layout: ['centered', 'overlap', 'minimal'],
      class: { scrim: 'bg-[radial-gradient(60%_60%_at_50%_42%,color-mix(in_srgb,var(--mz-color-background)_82%,transparent),transparent)]' },
    },
    {
      scrim: 'fade',
      layout: ['split', 'start'],
      class: { scrim: 'bg-linear-to-r from-background/85 via-background/45 to-transparent rtl:bg-linear-to-l' },
    },
  ],
  defaultVariants: {
    layout: 'centered',
    size: 'lg',
  },
})
