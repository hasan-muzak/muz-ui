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
      'focus-ring transition-[background-color,border-color,color,box-shadow,padding,scale,opacity] motion-200 ease-standard',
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
      xs: { root: 'h-8 min-w-8 rounded-md text-xs [--mz-fab-gap:0.375rem] [--mz-icon-size:1rem]' },
      sm: { root: 'h-10 min-w-10 rounded-lg text-xs [--mz-fab-gap:0.375rem] [--mz-icon-size:1rem]' },
      md: { root: 'h-14 min-w-14 rounded-xl text-xs [--mz-fab-gap:0.5rem] [--mz-icon-size:1rem]' },
      lg: { root: 'h-20 min-w-20 rounded-2xl text-sm [--mz-fab-gap:0.5rem] [--mz-icon-size:1.25rem]' },
      xl: { root: 'h-24 min-w-24 rounded-2xl text-base [--mz-fab-gap:0.75rem] [--mz-icon-size:1.5rem]' },
    },
    /** The label is shown. */
    extended: {
      true: {},
      false: {},
    },
    // Hover raises it one level, as in the spec (3 → 4, lowered 1 → 2).
    elevation: {
      0: { root: 'shadow-none' },
      1: { root: 'shadow-elevation-1 hover:shadow-elevation-2 active:shadow-elevation-1' },
      2: { root: 'shadow-elevation-2 hover:shadow-elevation-3 active:shadow-elevation-2' },
      3: { root: 'shadow-elevation-3 hover:shadow-elevation-4 active:shadow-elevation-3' },
      4: { root: 'shadow-elevation-4 hover:shadow-elevation-5 active:shadow-elevation-4' },
      5: { root: 'shadow-elevation-5' },
    },
    // Below dialogs (`z-50`) and snackbars, which are over it; clear of a notch and a home bar.
    placed: {
      fixed: { root: 'fixed z-40' },
      absolute: { root: 'absolute z-40' },
    },
    position: {
      'bottom-end': { root: 'end-4 bottom-[max(1rem,env(safe-area-inset-bottom))]' },
      'bottom-start': { root: 'start-4 bottom-[max(1rem,env(safe-area-inset-bottom))]' },
      'bottom': { root: 'inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto w-fit' },
      'top-end': { root: 'end-4 top-[max(1rem,env(safe-area-inset-top))]' },
      'top-start': { root: 'start-4 top-[max(1rem,env(safe-area-inset-top))]' },
      'top': { root: 'inset-x-0 top-[max(1rem,env(safe-area-inset-top))] mx-auto w-fit' },
    },
    /** Shrunk away into its middle. */
    hidden: {
      true: { root: 'pointer-events-none scale-0 opacity-0' },
    },
    loading: {
      true: { root: 'pointer-events-none' },
    },
  },
  compoundVariants: [
    // A square around the icon, and with a label a little more room at the end, as in the spec.
    {
      extended: false,
      size: 'xs',
      class: { root: 'px-2' },
    },
    {
      extended: false,
      size: 'sm',
      class: { root: 'px-3' },
    },
    {
      extended: false,
      size: 'md',
      class: { root: 'px-5' },
    },
    {
      extended: false,
      size: 'lg',
      class: { root: 'px-7.5' },
    },
    {
      extended: false,
      size: 'xl',
      class: { root: 'px-9' },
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
      class: { root: 'ps-6 pe-7' },
    },
    {
      extended: true,
      size: 'xl',
      class: { root: 'ps-7 pe-8' },
    },
    // Low, a surface FAB takes a lower surface, as Material's lowered one.
    {
      variant: 'surface',
      elevation: [0, 1],
      class: { root: 'bg-surface-container-low' },
    },
  ],
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
    elevation: 3,
  },
})
