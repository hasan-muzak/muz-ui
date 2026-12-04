import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Normal theme alert: a light tint with a matching border and neutral text.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const alertNormal = tv({
  slots: {
    root: 'relative grid w-full grid-cols-1 grid-rows-[1fr] rounded-md border border-transparent text-start',
    inner: 'flex min-h-0 min-w-0 items-start',
    icon: 'flex shrink-0 items-center',
    body: 'flex min-w-0 grow',
    content: 'min-w-0 wrap-break-word',
    title: 'font-medium',
    description: ['py-0.5', ...RICH_TEXT],
    actions: 'flex flex-wrap items-center gap-2',
    close: 'relative -me-1 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm focus-ring transition-colors duration-150 select-none hover:bg-current/10 active:bg-current/15',
  },
  variants: {
    variant: {
      tonal: { root: 'border-tone/25 bg-tone-tint text-on-surface', icon: 'text-tone' },
      filled: { root: 'bg-tone text-on-tone [--mz-focus-ring-color:var(--mz-on-tone)]' },
      outlined: {
        root: 'border-outline-variant bg-surface text-on-surface',
        icon: 'text-tone',
        description: 'text-on-surface-variant',
        close: 'text-on-surface-variant',
      },
      elevated: {
        root: 'border-outline-variant bg-surface text-on-surface shadow-elevation-3',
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
        icon: 'h-7 [--mz-icon-size:1.125rem]',
        content: 'py-1',
        title: 'text-sm/5',
        description: 'text-xs/4',
        close: 'size-7 [--mz-icon-size:1rem]',
      },
      lg: {
        inner: 'gap-3 px-4 py-3',
        icon: 'h-8 [--mz-icon-size:1.375rem]',
        content: 'py-1',
        title: 'text-base/6',
        description: 'text-sm/5',
        close: 'size-8 [--mz-icon-size:1.25rem]',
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
