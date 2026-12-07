import { tv } from '../../utils/tv'

/**
 * Material 3 floating action button. Sizes, corners and elevation are those of the spec:
 * 40, 56 and 96px with corners of 12, 16 and 28px, and the 80px medium FAB of Material 3
 * Expressive; `xs` is ours, for dense screens. Level 3, 4 under the pointer. Text and icons
 * are the library's dense ones (12px and 16px up to `md`), not the spec's 14px and 24px.
 * The label folds into the icon by animating the columns of a grid, so nothing is measured.
 */
export const fabMaterial = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,color,box-shadow,padding,scale,opacity] motion-300 ease-emphasized',
      'data-disabled:pointer-events-none data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none',
    ],
    icon: 'relative',
    label: 'relative grid grid-cols-[1fr] transition-[grid-template-columns,opacity] motion-300 ease-emphasized data-folded:grid-cols-[0fr] data-folded:opacity-0',
    /** Clips the text while it folds. */
    labelClip: 'min-w-0 overflow-hidden',
    labelText: 'block ps-1',
  },
  variants: {
    variant: {
      tonal: { root: 'bg-tone-container text-on-tone-container' },
      filled: { root: 'bg-tone text-on-tone' },
      surface: { root: 'bg-surface-container-high text-tone' },
    },
    size: {
      xs: { root: 'h-9 min-w-9 rounded-sm text-xs [--mz-fab-gap:0.375rem] [--mz-icon-size:1rem]' },
      sm: { root: 'h-10 min-w-10 rounded-md text-xs [--mz-fab-gap:0.375rem] [--mz-icon-size:1rem]' },
      md: { root: 'h-14 min-w-14 rounded-lg text-sm [--mz-fab-gap:0.5rem] [--mz-icon-size:1rem]' },
      lg: { root: 'h-20 min-w-20 rounded-xl text-sm [--mz-fab-gap:0.5rem] [--mz-icon-size:1.25rem]' },
      xl: { root: 'h-24 min-w-24 rounded-xl text-base [--mz-fab-gap:0.75rem] [--mz-icon-size:1.5rem]' },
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
    /** With an icon, the text keeps the gap from it. */
    iconed: {
      true: { labelText: 'ps-(--mz-fab-gap)' },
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

/**
 * Material 3 Expressive FAB menu: the actions are pills of the FAB's colour in a column beside
 * it, each with a little shadow because nothing is behind them, and they come out one after
 * another from the FAB. Text and icons are the library's dense ones.
 */
export const fabMenuMaterial = tv({
  slots: {
    list: 'z-40 flex flex-col gap-1 outline-hidden data-[state=closed]:animate-fade-out',
    item: [
      'relative inline-flex cursor-pointer items-center gap-2 rounded-pill font-medium whitespace-nowrap no-underline outline-none select-none',
      'focus-ring shadow-elevation-2 transition-[background-color,box-shadow] motion-150 ease-standard hover:shadow-elevation-3',
      'data-disabled:pointer-events-none data-disabled:opacity-38 data-disabled:shadow-none',
      'animate-rise-in',
    ],
    itemIcon: 'relative shrink-0',
    itemLabel: 'relative',
    /** The FAB that opens it; its own parts follow under `trigger`. */
    trigger: '',
    /** The two icons of the FAB, one over the other. */
    icons: 'relative grid place-items-center',
    /** The icon while it is closed. */
    openIcon: 'col-start-1 row-start-1 transition-[rotate,opacity] motion-300 ease-emphasized',
    /** The icon while it is open. */
    closeIcon: 'col-start-1 row-start-1 transition-[rotate,opacity] motion-300 ease-emphasized',
  },
  variants: {
    /** The icons turn into each other. */
    open: {
      true: { openIcon: 'rotate-90 opacity-0' },
      false: { closeIcon: '-rotate-90 opacity-0' },
    },
    variant: {
      tonal: { item: 'bg-tone-container text-on-tone-container' },
      filled: { item: 'bg-tone text-on-tone' },
      surface: { item: 'bg-surface-container-high text-tone' },
    },
    size: {
      sm: { item: 'h-9 px-3 text-xs [--mz-icon-size:1rem]' },
      md: { item: 'h-10 px-4 text-sm [--mz-icon-size:1rem]' },
      lg: { item: 'h-12 px-5 text-sm [--mz-icon-size:1.25rem]' },
    },
    /** Where the actions come from: up out of a FAB below them, down out of one above. */
    side: {
      top: { list: '[--mz-rise:0.75rem]' },
      bottom: { list: '[--mz-rise:-0.75rem]' },
    },
    align: {
      start: { list: 'items-start' },
      center: { list: 'items-center' },
      end: { list: 'items-end' },
    },
  },
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
    side: 'top',
    align: 'end',
  },
})
