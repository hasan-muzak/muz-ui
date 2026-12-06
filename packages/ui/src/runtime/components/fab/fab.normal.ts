import { tv } from '../../utils/tv'

/**
 * Normal theme FAB: a raised, rounded square with a hairline and a soft shadow; hover by colour.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const fabNormal = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,border-color,color,box-shadow,padding] motion-200 ease-standard',
      'data-disabled:pointer-events-none data-disabled:opacity-50 data-disabled:shadow-none',
    ],
    icon: 'relative',
    label: 'relative grid grid-cols-[1fr] transition-[grid-template-columns,opacity] motion-200 ease-standard data-folded:grid-cols-[0fr] data-folded:opacity-0',
  },
  variants: {
    variant: {
      tonal: { root: 'border-tone/15 bg-tone-container text-on-tone-container hover:bg-tone-container/85' },
      filled: { root: 'border-transparent bg-tone text-on-tone hover:bg-tone/90 active:bg-tone/80' },
      surface: { root: 'border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low active:bg-surface-container' },
    },
    size: {
      sm: { root: 'h-10 min-w-10 rounded-lg text-sm [--mz-fab-gap:0.5rem] [--mz-icon-size:1.25rem]' },
      md: { root: 'h-14 min-w-14 rounded-xl text-sm [--mz-fab-gap:0.625rem] [--mz-icon-size:1.5rem]' },
      lg: { root: 'h-24 min-w-24 rounded-2xl text-2xl [--mz-fab-gap:1rem] [--mz-icon-size:2.25rem]' },
    },
    /** The label is shown. */
    extended: {
      true: {},
      false: {},
    },
    lowered: {
      true: { root: 'shadow-elevation-1' },
      false: { root: 'shadow-elevation-3 hover:shadow-elevation-4' },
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
