import { tv } from '../../utils/tv'
import { snackbarHostNormal, snackbarNormal } from './snackbar.normal'

/**
 * Fab snackbar (fabkit's toast). Its default, `inverse`, is the blurred material of a menu
 * rather than a white bar: elevated-high at 70% under a 50px blur, a subdued line and
 * shadow-bottom-md. Corners follow fabkit's feedback radii (10 / 14 / 16px). The close button is
 * fabkit's `XButton`, round on a fill that lightens on hover.
 */
export const snackbarFab = tv({
  extend: snackbarNormal,
  slots: {
    root: 'tracking-[0.02em] shadow-elevation-5',
    title: 'font-medium',
    description: 'opacity-100 text-on-surface-variant',
    close: 'rounded-full bg-current/15 transition-colors motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:bg-current/35',
  },
  variants: {
    variant: {
      inverse: { root: 'border-outline-variant bg-surface-container-highest/70 text-on-surface backdrop-blur-[3.125rem]', close: 'text-on-surface' },
      elevated: { root: 'border-outline-variant bg-surface-container-high', icon: 'text-tone', close: 'text-on-surface' },
      tonal: { root: 'border-tone/40 bg-surface-container bg-linear-to-r from-tone-tint to-tone-tint', icon: 'text-tone', close: 'text-on-surface' },
      filled: { root: 'bg-tone text-on-tone', description: 'text-on-tone/80' },
    },
    size: {
      xs: { root: 'rounded-[0.625rem]', close: 'size-5 [--mz-icon-size:0.75rem]' },
      sm: { root: 'rounded-[0.625rem]', close: 'size-6 [--mz-icon-size:0.875rem]' },
      md: { root: 'rounded-[0.875rem] px-4 py-2', close: 'size-7 [--mz-icon-size:0.875rem]' },
      lg: { root: 'rounded-2xl px-5 py-2.5', close: 'size-8 [--mz-icon-size:1rem]' },
      xl: { root: 'rounded-2xl px-6 py-3', close: 'size-9 [--mz-icon-size:1.125rem]' },
    },
  },
  compoundVariants: [
    {
      variant: 'inverse',
      colored: true,
      class: { icon: 'text-tone' },
    },
  ],
})

/** The stack of snackbars: as Normal's, with fabkit's 2px focus outline around one. */
export const snackbarHostFab = tv({
  extend: snackbarHostNormal,
  slots: {
    swipe: 'rounded-[0.875rem] outline-on-surface',
  },
})
