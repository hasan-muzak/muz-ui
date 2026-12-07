import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/** The parts a dialog and a drawer share. */
export const MODAL_PARTS_NORMAL = {
  inner: 'flex min-h-0 grow flex-col',
  // The lines appear while content is scrolled under the header or the actions.
  header: 'flex shrink-0 border-b border-transparent px-5 pt-5 pb-3 transition-colors motion-150 last:pb-5 data-divided:border-outline-variant',
  icon: 'flex shrink-0 text-tone [--mz-icon-size:1.5rem]',
  iconSymbol: '',
  text: 'min-w-0 wrap-break-word',
  title: 'text-sm/5 font-semibold',
  description: ['text-on-surface-variant not-first:mt-1', ...RICH_TEXT],
  body: 'min-h-0 grow overflow-y-auto overscroll-contain px-5 py-1 wrap-break-word first:pt-5 last:pb-5',
  actions: 'mt-auto flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-transparent px-5 pt-4 pb-5 transition-colors motion-150 first:pt-5 data-divided:border-outline-variant',
  close: 'absolute end-4 top-4.5 size-7 inline-flex cursor-pointer items-center justify-center rounded-sm text-on-surface-variant focus-ring select-none [--mz-icon-size:1.25rem] transition-colors motion-150 hover:bg-row-hover',
  closeIcon: 'relative',
}

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const dialogNormal = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 bg-overlay backdrop-blur-overlay',
    // Centred with auto margins, which leaves `translate` and `scale` to the animation.
    root: 'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-3rem)] w-[calc(100%-2rem)] flex-col rounded-lg border border-outline-variant bg-surface-bright [--mz-card-bg:var(--mz-color-surface-bright)] shadow-elevation-4 text-start text-sm/5 text-on-surface outline-hidden',
    ...MODAL_PARTS_NORMAL,
  },
  variants: {
    size: {
      xs: { root: 'max-w-80' },
      sm: { root: 'max-w-96' },
      md: { root: 'max-w-120' },
      lg: { root: 'max-w-160' },
      xl: { root: 'max-w-224' },
    },
    position: {
      center: {},
      top: { root: 'mt-[10dvh] max-h-[80dvh]' },
    },
    fullscreen: {
      true: { root: 'm-0 h-full max-h-none w-full max-w-none rounded-none border-0' },
      mobile: { root: 'max-sm:m-0 max-sm:h-full max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none max-sm:border-0' },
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
        root: 'data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    position: 'center',
  },
})
