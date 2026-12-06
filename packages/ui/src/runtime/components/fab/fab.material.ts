import { tv } from '../../utils/tv'

/**
 * Material 3 floating action button. Sizes, corners and elevation are those of the spec
 * (40, 56 and 96px; levels 3 and 4, or 1 and 2 lowered). The label folds into the icon by
 * animating the columns of a grid, so nothing is measured.
 */
export const fabMaterial = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,color,box-shadow,padding] motion-300 ease-emphasized',
      'data-disabled:pointer-events-none data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none',
    ],
    icon: 'relative',
    label: 'relative grid grid-cols-[1fr] transition-[grid-template-columns,opacity] motion-300 ease-emphasized data-folded:grid-cols-[0fr] data-folded:opacity-0',
  },
  variants: {
    variant: {
      tonal: { root: 'bg-tone-container text-on-tone-container' },
      filled: { root: 'bg-tone text-on-tone' },
      surface: { root: 'bg-surface-container-high text-tone' },
    },
    size: {
      sm: { root: 'h-10 min-w-10 rounded-md text-sm [--mz-fab-gap:0.5rem] [--mz-icon-size:1.5rem]' },
      md: { root: 'h-14 min-w-14 rounded-lg text-sm [--mz-fab-gap:0.75rem] [--mz-icon-size:1.5rem]' },
      lg: { root: 'h-24 min-w-24 rounded-xl text-2xl [--mz-fab-gap:1rem] [--mz-icon-size:2.25rem]' },
    },
    /** The label is shown. */
    extended: {
      true: {},
      false: {},
    },
    lowered: {
      true: { root: 'shadow-elevation-1 hover:shadow-elevation-2 active:shadow-elevation-1' },
      false: { root: 'shadow-elevation-3 hover:shadow-elevation-4 active:shadow-elevation-3' },
    },
  },
  compoundVariants: [
    // A square around the icon, and with a label a little more room at the end, as in the spec.
    {
      extended: false,
      size: 'sm',
      class: { root: 'px-2' },
    },
    {
      extended: false,
      size: 'md',
      class: { root: 'px-4' },
    },
    {
      extended: false,
      size: 'lg',
      class: { root: 'px-7.5' },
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
      class: { root: 'ps-7 pe-8' },
    },
    {
      variant: 'surface',
      lowered: true,
      class: { root: 'bg-surface-container-low' },
    },
  ],
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
    lowered: false,
  },
})
