import { tv } from '../../utils/tv'
import { notificationsNormal } from './notifications.normal'

/**
 * Fab notifications: fabkit list rows in a panel of the blurred menu material. Rows fill white
 * 15% on hover (fill-transparent-hover) with 8px corners inside 8px of padding, the heading is
 * medium at 16px, and the icon box is a neutral fill rather than a tint.
 */
export const notificationsFab = tv({
  extend: notificationsNormal,
  slots: {
    root: 'tracking-[0.02em]',
    header: 'min-h-14 ps-4 pe-2',
    title: 'text-base/6 font-semibold tracking-[-0.005em]',
    list: 'gap-0.5 p-2',
    item: 'rounded-md px-3 py-3 hover:bg-on-surface/15 active:bg-on-surface/10',
    leading: 'rounded-lg bg-on-surface/10 text-on-surface',
    meta: 'tracking-[0.03em]',
    dot: 'end-3 top-4.5',
    footer: 'tracking-[0.03em]',
  },
  variants: {
    inline: {
      true: { root: 'rounded-2xl border-outline-variant bg-surface-container-highest/70 shadow-elevation-5 backdrop-blur-[3.125rem]' },
    },
  },
})
