import { tv } from '../../utils/tv'
import { alertNormal } from './alert.normal'

/**
 * Fab alert (fabkit feedback). Flat fills without lines: a 20 % tint of the colour, or a raised
 * surface; corners of 10 / 14 / 16px as fabkit's feedback objects, 16px padding at the middle
 * size. The close button is fabkit's round `XButton` on its own 15 % fill.
 */
export const alertFab = tv({
  extend: alertNormal,
  slots: {
    root: 'rounded-[0.875rem]',
    title: 'font-medium tracking-[0.01em]',
    close: 'rounded-full bg-on-surface/15 text-on-surface-variant hover:bg-on-surface/35 hover:text-on-surface active:bg-on-surface/15',
  },
  variants: {
    variant: {
      tonal: { root: 'border-transparent bg-tone-container text-on-surface', icon: 'text-tone' },
      filled: { root: 'bg-tone text-on-tone', close: 'bg-on-tone/15 text-on-tone hover:bg-on-tone/30 hover:text-on-tone' },
      outlined: { root: 'border-outline-variant bg-surface-container-low text-on-surface' },
      elevated: { root: 'border-outline-variant bg-surface-container text-on-surface shadow-elevation-2' },
      text: { close: 'bg-transparent hover:bg-on-surface/15' },
    },
    size: {
      xs: { root: 'rounded-lg', inner: 'gap-2 px-2.5 py-1', close: 'mt-0.5 size-5 [--mz-icon-size:0.75rem]' },
      sm: { root: 'rounded-lg', inner: 'gap-2 px-3 py-1.5', close: 'mt-1 size-5 [--mz-icon-size:0.75rem]' },
      md: {
        root: 'rounded-[0.875rem]',
        inner: 'gap-3 px-4 py-3',
        icon: '[--mz-icon-size:1.25rem]',
        close: 'mt-0.5 size-6 [--mz-icon-size:0.875rem]',
      },
      lg: {
        root: 'rounded-2xl',
        inner: 'gap-4 px-5 py-4',
        icon: '[--mz-icon-size:1.5rem]',
        close: 'mt-1 size-7 [--mz-icon-size:1rem]',
      },
      xl: {
        root: 'rounded-2xl',
        inner: 'gap-4 px-6 py-5',
        icon: '[--mz-icon-size:1.75rem]',
        close: 'mt-1 size-8 [--mz-icon-size:1.125rem]',
      },
    },
  },
  // After the sizes' corners: a banner runs edge to edge.
  compoundVariants: [
    {
      banner: true,
      class: { root: 'rounded-none' },
    },
  ],
})
