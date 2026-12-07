import { tv } from '../../utils/tv'
import { menuNormal } from './menu.normal'

/**
 * Fab menu: fabkit's navigation flyout and `Menu-listbox`. Blurred material (elevated-high at
 * 70% under a 50px blur), a 1px subdued line, 16px corners and the five-layer shadow-bottom-md.
 * Rows are 8px-cornered (selection-radius-child-xl) and only fill, white 15%, when highlighted;
 * the panel has 8px around them (selection-padding-parent-xl). The rows belong to the list, so
 * they are reached from here through the action every row holds.
 */
export const menuFab = tv({
  extend: menuNormal,
  slots: {
    root: [
      'min-w-48 rounded-lg border-outline-variant bg-surface-container-highest/70 shadow-elevation-5 backdrop-blur-[2.34375rem] tracking-[0.02em]',
      '[&_:has(>[data-mz-action])]:rounded-md',
      '[&_:has(>[data-mz-action][data-highlighted])]:bg-on-surface/15 [&_:has(>[data-mz-action][data-state=open])]:bg-on-surface/15',
    ],
    header: 'border-outline-variant px-4 py-3',
    footer: 'border-outline-variant px-4 py-3',
  },
  variants: {
    variant: {
      inset: { viewport: 'p-4' },
      flush: { viewport: 'py-4' },
    },
  },
})
