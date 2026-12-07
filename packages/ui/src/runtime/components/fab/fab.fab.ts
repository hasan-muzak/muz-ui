import { tv } from '../../utils/tv'
import { fabNormal } from './fab.normal'

/** fabkit's hover: the accent mixed a quarter of the way to white. */
const LIGHTEN = 'hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]'

/**
 * Fab floating action button, built from fabkit's button: no line, fills that lighten under the
 * pointer and return when pressed, medium weight with fabkit's letter spacing, and its fast
 * ease. Corners grow with the size (8 / 10 / 12 / 16 / 24px). The neutral button floats on the
 * blurred, see-through surface fabkit uses for overlays.
 */
export const fabFab = tv({
  extend: fabNormal,
  slots: {
    root: 'border-transparent font-medium tracking-[0.02em] transition-[background-color,color,box-shadow,padding,scale,opacity] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
  },
  variants: {
    variant: {
      tonal: { root: 'border-transparent bg-tone-container text-tone hover:bg-tone/35 active:bg-tone-container' },
      filled: { root: `border-transparent bg-tone text-on-tone ${LIGHTEN} active:bg-tone` },
      surface: { root: 'border-outline-variant bg-surface-container-highest/70 text-on-surface backdrop-blur-[2.34rem] hover:bg-surface-container-highest active:bg-surface-container-highest/70' },
    },
    size: {
      xs: { root: 'h-8 min-w-8 rounded-md text-xs' },
      sm: { root: 'h-10 min-w-10 rounded-lg text-sm' },
      md: { root: 'h-12 min-w-12 rounded-xl text-sm [--mz-icon-size:1.25rem]' },
      lg: { root: 'h-16 min-w-16 rounded-2xl text-base [--mz-icon-size:1.5rem]' },
      xl: { root: 'h-20 min-w-20 rounded-3xl text-base [--mz-icon-size:1.75rem]' },
    },
    // fabkit's shadows are darker and tighter than Normal's, and hover changes the fill instead.
    elevation: {
      1: { root: 'shadow-elevation-1 hover:shadow-elevation-1' },
      2: { root: 'shadow-elevation-2 hover:shadow-elevation-2' },
      3: { root: 'shadow-elevation-3 hover:shadow-elevation-3' },
      4: { root: 'shadow-elevation-4 hover:shadow-elevation-4' },
    },
  },
  compoundVariants: [
    {
      extended: false,
      size: 'xs',
      class: { root: 'px-2' },
    },
    {
      extended: false,
      size: 'sm',
      class: { root: 'px-2.5' },
    },
    {
      extended: false,
      size: 'md',
      class: { root: 'px-3.5' },
    },
    {
      extended: false,
      size: 'lg',
      class: { root: 'px-5' },
    },
    {
      extended: false,
      size: 'xl',
      class: { root: 'px-6' },
    },
    {
      extended: true,
      size: 'xs',
      class: { root: 'ps-2.5 pe-3' },
    },
    {
      extended: true,
      size: 'sm',
      class: { root: 'ps-3 pe-4' },
    },
    {
      extended: true,
      size: 'md',
      class: { root: 'ps-4 pe-5' },
    },
    {
      extended: true,
      size: 'lg',
      class: { root: 'ps-5 pe-6' },
    },
    {
      extended: true,
      size: 'xl',
      class: { root: 'ps-6 pe-7' },
    },
    {
      variant: 'surface',
      elevation: [0, 1],
      class: { root: 'bg-surface-container-highest/70' },
    },
  ],
})
