import { tv } from '../../utils/tv'
import { MODAL_PARTS_NORMAL } from '../dialog/dialog.normal'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const drawerNormal = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 bg-overlay backdrop-blur-overlay',
    // The variables hold the distance it is being dragged.
    root: [
      'fixed z-50 flex flex-col rounded-lg border-outline-variant bg-surface shadow-elevation-4 text-start text-sm/5 text-on-surface outline-hidden',
      'transform-[translate3d(var(--drawer-swipe-movement-x,0px),var(--drawer-swipe-movement-y,0px),0)]',
      'transition-transform motion-200 ease-standard data-swiping:transition-none data-swiping:select-none',
    ],
    handle: 'z-1 flex shrink-0 cursor-grab touch-none items-center justify-center before:rounded-full before:bg-on-surface-variant/40 active:cursor-grabbing',
    ...MODAL_PARTS_NORMAL,
    inner: 'flex min-h-0 grow flex-col pb-[env(safe-area-inset-bottom)]',
  },
  variants: {
    // `--mz-slide-*`: where it enters from and leaves to. The extra 1rem covers `inset`.
    // `--mz-stacked`: drawers open on top of it, which push it further in.
    side: {
      left: {
        root: 'inset-y-0 left-0 w-[calc(100%-3rem)] [--mz-slide-x:calc(-100%-1rem)] data-stacked:translate-x-[calc(var(--mz-stacked)*1.5rem)]',
        handle: 'absolute top-1/2 right-0 h-32 w-4 -translate-y-1/2 before:h-8 before:w-1',
      },
      right: {
        root: 'inset-y-0 right-0 w-[calc(100%-3rem)] [--mz-slide-x:calc(100%+1rem)] data-stacked:translate-x-[calc(var(--mz-stacked)*-1.5rem)]',
        handle: 'absolute top-1/2 left-0 h-32 w-4 -translate-y-1/2 before:h-8 before:w-1',
      },
      top: {
        root: 'inset-x-0 top-0 mx-auto max-h-[85dvh] w-full max-w-160 [--mz-slide-y:calc(-100%-1rem)] data-stacked:translate-y-[calc(var(--mz-stacked)*1.5rem)]',
        handle: 'relative order-last h-6 w-32 self-center before:h-1 before:w-8',
      },
      bottom: {
        root: 'inset-x-0 bottom-0 mx-auto max-h-[85dvh] w-full max-w-160 [--mz-slide-y:calc(100%+1rem)] data-stacked:translate-y-[calc(var(--mz-stacked)*-1.5rem)]',
        handle: 'relative -mb-3 h-6 w-32 self-center before:h-1 before:w-8',
      },
    },
    size: {
      sm: {},
      md: {},
      lg: {},
      xl: {},
      full: { root: 'h-full max-h-none w-full max-w-none' },
    },
    inset: {
      true: {},
    },
    hasIcon: {
      true: { header: 'items-start gap-3' },
    },
    // Keeps the header's text clear of the close button.
    hasClose: {
      true: { header: 'pe-14' },
    },
    // The page is already behind the overlay of another dialog or drawer.
    covered: {
      true: { overlay: 'bg-overlay/50 backdrop-blur-[calc(var(--mz-overlay-blur)/2)]' },
    },
    animated: {
      true: {
        overlay: 'data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in',
        root: 'data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in',
      },
    },
  },
  compoundVariants: [
    {
      side: ['left', 'right'],
      size: 'sm',
      class: { root: 'max-w-80' },
    },
    {
      side: ['left', 'right'],
      size: 'md',
      class: { root: 'max-w-100' },
    },
    {
      side: ['left', 'right'],
      size: 'lg',
      class: { root: 'max-w-140' },
    },
    {
      side: ['left', 'right'],
      size: 'xl',
      class: { root: 'max-w-200' },
    },
    {
      side: 'left',
      inset: true,
      class: { root: 'inset-y-4 left-4' },
    },
    {
      side: 'right',
      inset: true,
      class: { root: 'inset-y-4 right-4' },
    },
    {
      side: 'top',
      inset: true,
      class: { root: 'top-4 w-[calc(100%-2rem)]' },
    },
    {
      side: 'bottom',
      inset: true,
      class: { root: 'bottom-4 w-[calc(100%-2rem)]' },
    },
    {
      side: ['left', 'right'],
      inset: true,
      size: 'full',
      class: { root: 'h-auto w-[calc(100%-2rem)]' },
    },
    {
      side: ['top', 'bottom'],
      inset: true,
      size: 'full',
      class: { root: 'h-[calc(100%-2rem)]' },
    },
    {
      side: 'left',
      inset: false,
      class: { root: 'border-r' },
    },
    {
      side: 'right',
      inset: false,
      class: { root: 'border-l' },
    },
    {
      side: 'top',
      inset: false,
      class: { root: 'border-x border-b' },
    },
    {
      side: 'bottom',
      inset: false,
      class: { root: 'border-x border-t' },
    },
    {
      inset: true,
      class: { root: 'border' },
    },
  ],
  defaultVariants: {
    side: 'right',
    size: 'md',
  },
})
