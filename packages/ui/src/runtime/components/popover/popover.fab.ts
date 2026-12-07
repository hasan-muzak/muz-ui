import { tv } from '../../utils/tv'
import { popoverNormal } from './popover.normal'

/**
 * Fab popover: the same blurred material as a menu (elevated-high at 70%, 50px blur, subdued
 * line, 16px corners, shadow-bottom-md), with fabkit's 16px of padding (feedback-padding-md).
 * Its close button is fabkit's `XButton`: round, on the subtle fill, lighter on hover.
 */
export const popoverFab = tv({
  extend: popoverNormal,
  slots: {
    root: 'rounded-2xl border-outline-variant bg-surface-container-highest/70 [--mz-card-bg:var(--mz-color-surface-container-highest)] shadow-elevation-5 backdrop-blur-[3.125rem] tracking-[0.02em]',
    header: 'gap-3 px-4 pt-4 pb-1 last:pb-4 data-divided:border-outline-variant',
    title: 'font-medium',
    body: 'px-4 py-4',
    actions: 'gap-2 px-4 pt-1 pb-4 data-divided:border-outline-variant',
    close: [
      'end-3 top-3 size-7 rounded-full bg-on-surface/15 text-on-surface [--mz-icon-size:0.875rem]',
      'transition-colors motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:bg-on-surface/35',
    ],
    arrow: 'fill-surface-container-highest stroke-outline-variant',
  },
  variants: {
    hasClose: {
      true: { header: 'pe-12', body: 'pe-12' },
    },
    hasArrow: {
      true: { root: 'shadow-none drop-elevation-5' },
    },
  },
})
