import { tv } from '../../utils/tv'
import { MODAL_PARTS_FAB } from '../dialog/dialog.fab'
import { drawerNormal } from './drawer.normal'

/**
 * Fab drawer: a sheet of the dialog's surface (elevated-medium, subdued line, shadow-bottom-md)
 * with 16px corners, and the dialog's heading and round close button. A sheet is narrower than a
 * dialog, so it keeps 1.5rem of padding (feedback-padding-common) rather than 2rem.
 */
export const drawerFab = tv({
  extend: drawerNormal,
  slots: {
    root: 'rounded-2xl border-outline-variant bg-surface-container [--mz-card-bg:var(--mz-color-surface-container)] shadow-elevation-5',
    handle: 'before:bg-on-surface/35',
    ...MODAL_PARTS_FAB,
    header: 'px-6 pt-6 pb-3 last:pb-6 data-divided:border-outline-variant',
    body: 'px-6 py-1 tracking-[0.02em] first:pt-6 last:pb-6',
    actions: 'gap-2 px-6 pt-5 pb-6 first:pt-6 data-divided:border-outline-variant',
  },
  variants: {
    hasClose: {
      true: { header: 'pe-14' },
    },
  },
})
