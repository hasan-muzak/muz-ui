import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/** The parts a dialog and a drawer share. */
export const MODAL_PARTS_MATERIAL = {
  inner: 'flex min-h-0 grow flex-col',
  // The lines appear while content is scrolled under the header or the actions.
  header: 'flex shrink-0 border-b border-transparent px-6 pt-6 pb-3 transition-colors motion-150 last:pb-6 data-divided:border-outline-variant',
  icon: 'flex shrink-0 text-tone [--mz-icon-size:1.5rem]',
  iconSymbol: '',
  text: 'min-w-0 wrap-break-word',
  title: 'text-sm/5 font-medium',
  description: ['text-on-surface-variant not-first:mt-3', ...RICH_TEXT],
  body: 'min-h-0 grow overflow-y-auto overscroll-contain px-6 py-1 wrap-break-word first:pt-6 last:pb-6',
  actions: 'mt-auto flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-transparent px-6 pt-5 pb-6 transition-colors motion-150 first:pt-6 data-divided:border-outline-variant',
  close: 'absolute end-4 top-5.5 size-9 inline-flex cursor-pointer items-center justify-center rounded-pill text-on-surface-variant focus-ring select-none [--mz-icon-size:1.25rem]',
  closeIcon: 'relative',
}

/**
 * Material basic dialog: 28px corners, `surface-container-high`, elevation 3,
 * 24px padding, and a centred header when there is an icon. The page behind is
 * blurred and faded (`--mz-overlay`) instead of Material's 32% scrim.
 * https://github.com/material-components/material-web/blob/main/docs/components/dialog.md
 */
export const dialogMaterial = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 bg-overlay backdrop-blur-overlay',
    // Centred with auto margins, which leaves `translate` and `scale` to the animation.
    root: 'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-3rem)] w-[calc(100%-2rem)] flex-col rounded-xl bg-surface-bright [--mz-card-bg:var(--mz-color-surface-bright)] shadow-elevation-3 text-start text-sm/5 text-on-surface outline-hidden',
    ...MODAL_PARTS_MATERIAL,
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
      true: { root: 'm-0 h-full max-h-none w-full max-w-none rounded-none' },
      mobile: { root: 'max-sm:m-0 max-sm:h-full max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none' },
    },
    hasIcon: {
      true: { header: 'flex-col items-center gap-4 text-center' },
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
  compoundVariants: [
    // A centred header needs the same room on both sides.
    {
      hasIcon: true,
      hasClose: true,
      class: { header: 'ps-14' },
    },
  ],
  defaultVariants: {
    size: 'md',
    position: 'center',
  },
})
