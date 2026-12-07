import { tv } from '../../utils/tv'
import { dialogNormal } from './dialog.normal'

/**
 * The parts a Fab dialog and drawer share (fabkit `Modal`): 2rem of padding
 * (feedback-modal-padding), a 20px heading at -0.015em (heading-md), and fabkit's `XButton` to
 * close: round, on the subtle fill, 0.75rem from the corner (feedback-position-x-button).
 * Merged over Normal's parts, so only what differs is here.
 */
export const MODAL_PARTS_FAB = {
  header: 'px-8 pt-8 pb-3 last:pb-8 data-divided:border-outline-variant',
  icon: '[--mz-icon-size:1.5rem]',
  title: 'text-xl/7 font-semibold tracking-[-0.015em]',
  description: 'text-sm/5 tracking-[0.02em] not-first:mt-2',
  body: 'px-8 py-1 tracking-[0.02em] first:pt-8 last:pb-8',
  actions: 'gap-2 px-8 pt-6 pb-8 first:pt-8 data-divided:border-outline-variant',
  close: [
    'end-3 top-3 size-8 rounded-full bg-on-surface/15 text-on-surface [--mz-icon-size:1rem]',
    'motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:bg-on-surface/35',
  ],
}

/**
 * Fab dialog (fabkit `Modal`): elevated-medium, a subdued line, 24px corners
 * (feedback-modal-radius) and shadow-bottom-md, over fabkit's 65% black backdrop.
 */
export const dialogFab = tv({
  extend: dialogNormal,
  slots: {
    root: 'rounded-3xl border-outline-variant bg-surface-container [--mz-card-bg:var(--mz-color-surface-container)] shadow-elevation-5',
    ...MODAL_PARTS_FAB,
  },
  variants: {
    hasClose: {
      true: { header: 'pe-16' },
    },
  },
})
