import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Material has no alert component; this one is built from its parts: card
 * shape, accent containers, the type scale and state layers.
 *
 * Every first-row part (icon, first text line, close button, inline actions)
 * is as tall as the row (28px, or 32px for `lg`), so they line up whether the
 * text is one line or many. The border is always present, transparent when
 * unused: variants keep the same size, and forced-colors mode shows an outline.
 */
export const alertMaterial = tv({
  slots: {
    root: 'relative grid w-full grid-cols-1 grid-rows-[1fr] rounded-md border border-transparent text-start',
    inner: 'flex min-h-0 min-w-0 items-start',
    icon: 'flex shrink-0 items-center',
    body: 'flex min-w-0 grow',
    content: 'min-w-0 wrap-break-word',
    title: 'font-medium',
    description: ['py-0.5', ...RICH_TEXT],
    actions: 'flex flex-wrap items-center gap-2',
    close: 'relative -me-1 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill focus-ring select-none',
    closeIcon: 'relative',
  },
  variants: {
    variant: {
      tonal: { root: 'bg-tone-tint text-on-surface', icon: 'text-tone' },
      filled: { root: 'bg-tone text-on-tone [--mz-focus-ring-color:var(--mz-on-tone)]' },
      outlined: {
        root: 'border-tone/50 text-on-surface',
        icon: 'text-tone',
        description: 'text-on-surface-variant',
        close: 'text-on-surface-variant',
      },
      elevated: {
        root: 'bg-surface-container-low text-on-surface shadow-elevation-2',
        icon: 'text-tone',
        description: 'text-on-surface-variant',
        close: 'text-on-surface-variant',
      },
      text: {
        root: 'text-on-surface',
        icon: 'text-tone',
        description: 'text-on-surface-variant',
        close: 'text-on-surface-variant',
      },
    },
    size: {
      xs: {
        inner: 'gap-1.5 px-2 py-0.5',
        icon: 'h-6 [--mz-icon-size:0.875rem]',
        content: 'py-1',
        title: 'text-xs/4',
        description: 'text-[0.6875rem]/4',
        close: 'size-6 [--mz-icon-size:0.875rem]',
      },
      sm: {
        inner: 'gap-2 px-2.5 py-1',
        icon: 'h-7 [--mz-icon-size:1rem]',
        content: 'py-1',
        title: 'text-xs/5',
        description: 'text-xs/4',
        close: 'size-7 [--mz-icon-size:1rem]',
      },
      md: {
        inner: 'gap-2.5 px-3 py-2',
        icon: 'h-7 [--mz-icon-size:1.25rem]',
        content: 'py-1',
        title: 'text-sm/5',
        description: 'text-sm/5',
        close: 'size-7 [--mz-icon-size:1.125rem]',
      },
      lg: {
        inner: 'gap-3 px-4 py-3',
        icon: 'h-9 [--mz-icon-size:1.5rem]',
        content: 'py-1',
        title: 'text-base/6',
        description: 'text-sm/5',
        close: 'size-9 [--mz-icon-size:1.25rem]',
      },
      xl: {
        inner: 'gap-4 px-5 py-4',
        icon: 'h-10 [--mz-icon-size:1.75rem]',
        content: 'py-1.5',
        title: 'text-lg/7',
        description: 'text-base/6',
        close: 'size-10 [--mz-icon-size:1.5rem]',
      },
    },
    layout: {
      stacked: { body: 'flex-col', actions: 'py-1' },
      inline: { body: 'flex-wrap items-start gap-x-4', content: 'grow basis-56' },
    },
    banner: {
      true: { root: 'rounded-none border-x-0 border-t-0' },
    },
  },
  compoundVariants: [
    // `text` has no container, so it has no inline padding at any size.
    {
      variant: 'text',
      class: { inner: 'px-0' },
    },
  ],
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
    layout: 'stacked',
  },
})
