import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const menuNormal = tv({
  slots: {
    // Reka measures the room there is; a menu taller than that scrolls.
    root: 'relative z-50 flex max-h-(--reka-popper-available-height) w-max max-w-[min(var(--reka-popper-available-width),20rem)] min-w-40 flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-bright shadow-elevation-4 text-start text-sm/5 text-on-surface outline-hidden',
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
