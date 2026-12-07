import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Material 3 snackbar: inverse surface, 4px corners, elevation 3, body-medium and
 * an action in inverse-primary. `lg` has its 48px and 14px text; the default is
 * tighter, like the other controls. `elevated`, `tonal` and `filled` are ours.
 *
 * Every first-row part is as tall as the row, as in the alert. The border is
 * always there, and transparent when unused: forced colours show it.
 */
export const snackbarMaterial = tv({
  slots: {
    root: 'relative flex w-full min-w-0 items-start rounded-xs border border-transparent text-start shadow-elevation-3',
    icon: 'flex shrink-0 items-center',
    iconSymbol: '',
    body: 'flex min-w-0 grow flex-wrap items-start gap-x-3',
    content: 'min-w-0 grow basis-40 wrap-break-word',
    title: RICH_TEXT,
    description: ['opacity-80', ...RICH_TEXT],
    actions: 'ms-auto flex shrink-0 flex-wrap items-center gap-1',
    close: 'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill focus-ring select-none',
    closeIcon: 'relative',
  },
  variants: {
    variant: {
      inverse: { root: 'bg-inverse-surface text-inverse-on-surface' },
      elevated: { root: 'bg-surface-bright text-on-surface', icon: 'text-tone', close: 'text-on-surface-variant' },
      // The tint is see-through, and this lies on top of anything.
      tonal: { root: 'bg-surface bg-linear-to-r from-tone-tint to-tone-tint text-on-surface', icon: 'text-tone', close: 'text-on-surface-variant' },
      filled: { root: 'bg-tone text-on-tone' },
    },
    size: {
      xs: {
        root: 'gap-1.5 px-2 py-px text-xs/4',
        icon: 'h-6 [--mz-icon-size:0.875rem]',
        content: 'py-1',
        close: '-me-1 size-6 [--mz-icon-size:0.875rem]',
      },
      sm: {
        root: 'gap-2 px-2.5 py-px text-xs/4',
        icon: 'h-7 [--mz-icon-size:1rem]',
        content: 'py-1.5',
        close: '-me-1.5 size-7 [--mz-icon-size:1rem]',
      },
      md: {
        root: 'gap-2.5 px-3.5 py-1.25 text-sm/5',
        icon: 'h-7 [--mz-icon-size:1.125rem]',
        content: 'py-1.5',
        close: '-me-2 size-7 [--mz-icon-size:1.125rem]',
      },
      lg: {
        root: 'gap-3 px-4 py-1.75 text-sm/5',
        icon: 'h-9 [--mz-icon-size:1.25rem]',
        content: 'py-1.5',
        close: '-me-2 size-9 [--mz-icon-size:1.25rem]',
      },
      xl: {
        root: 'gap-3.5 px-5 py-2.25 text-base/6',
        icon: 'h-11 [--mz-icon-size:1.5rem]',
        content: 'py-2.5',
        close: '-me-2.5 size-11 [--mz-icon-size:1.5rem]',
      },
    },
    colored: {
      true: {},
    },
  },
  compoundVariants: [
    // A container is light where the page is light, and the bar dark.
    {
      variant: 'inverse',
      colored: true,
      class: { icon: 'text-tone-container' },
    },
  ],
  defaultVariants: {
    variant: 'inverse',
    size: 'md',
  },
})

/**
 * The edge of the screen they come from. An item is a grid row that grows and
 * shrinks, so the others move along. What sticks out while it does is on the side
 * of that edge, which looks as if it slides in.
 */
export const snackbarHostMaterial = tv({
  slots: {
    // A wrapper that draws nothing: it carries `aria-live`.
    live: 'contents',
    // Above dialogs, which are `z-50`. Only the snackbars take the pointer.
    root: 'pointer-events-none fixed inset-x-0 z-60 flex list-none p-3 outline-hidden',
    item: 'group/snackbar pointer-events-auto my-1 grid w-full grid-cols-1 grid-rows-[1fr] outline-hidden data-[state=closed]:pointer-events-none sm:w-fit sm:max-w-md sm:min-w-80',
    swipe: [
      'min-h-0 rounded-sm outline-offset-2 outline-primary group-focus-visible/snackbar:outline-2',
      'group-data-[swipe=cancel]/snackbar:transition-[translate] group-data-[swipe=cancel]/snackbar:motion-200',
      'group-data-[swipe=move]/snackbar:[translate:var(--reka-toast-swipe-move-x)_var(--reka-toast-swipe-move-y)]',
      'group-data-[swipe=end]/snackbar:[translate:var(--reka-toast-swipe-end-x)_var(--reka-toast-swipe-end-y)]',
    ],
  },
  variants: {
    // The newest is next to the edge.
    position: {
      'bottom': { root: 'bottom-0 flex-col items-center pb-[max(0.75rem,env(safe-area-inset-bottom))]', item: 'items-start' },
      'bottom-start': { root: 'bottom-0 flex-col items-start pb-[max(0.75rem,env(safe-area-inset-bottom))]', item: 'items-start' },
      'bottom-end': { root: 'bottom-0 flex-col items-end pb-[max(0.75rem,env(safe-area-inset-bottom))]', item: 'items-start' },
      'top': { root: 'top-0 flex-col-reverse items-center pt-[max(0.75rem,env(safe-area-inset-top))]', item: 'items-end' },
      'top-start': { root: 'top-0 flex-col-reverse items-start pt-[max(0.75rem,env(safe-area-inset-top))]', item: 'items-end' },
      'top-end': { root: 'top-0 flex-col-reverse items-end pt-[max(0.75rem,env(safe-area-inset-top))]', item: 'items-end' },
    },
    animated: {
      true: { item: 'data-[state=closed]:animate-snackbar-out data-[state=open]:animate-snackbar-in' },
    },
  },
  defaultVariants: {
    position: 'bottom',
  },
})
