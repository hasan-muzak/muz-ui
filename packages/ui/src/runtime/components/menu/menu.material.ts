import { tv } from '../../utils/tv'

/** Material 3 menu: `surface-container`, elevation 2, 4px corners, rows from edge to edge. */
export const menuMaterial = tv({
  slots: {
    // Reka measures the room there is; a menu taller than that scrolls.
    root: 'relative z-50 flex max-h-(--reka-popper-available-height) w-max max-w-[min(var(--reka-popper-available-width),20rem)] min-w-40 flex-col overflow-hidden rounded-xs bg-surface-container shadow-elevation-2 text-start text-xs/4 text-on-surface outline-hidden',
    header: 'shrink-0 border-b border-outline-variant px-3 py-2.5',
    viewport: 'relative flex min-h-0 grow flex-col overflow-y-auto overscroll-contain',
    footer: 'shrink-0 border-t border-outline-variant px-3 py-2.5',
  },
  variants: {
    variant: {
      inset: { viewport: 'p-1' },
      flush: { viewport: 'py-1' },
    },
    matchWidth: {
      true: { root: 'max-w-(--reka-popper-available-width) min-w-(--reka-popper-anchor-width)' },
    },
    animated: {
      true: {
        root: 'origin-(--reka-popper-transform-origin) data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
      },
    },
  },
})
