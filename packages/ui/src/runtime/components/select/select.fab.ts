import { tv } from '../../utils/tv'
import { selectNormal } from './select.normal'

/**
 * Fab select, autocomplete and combobox list. The panel is the Fab menu (blurred material,
 * 16px corners, 8px rows that fill white 15%); this recipe gives it fabkit's group headings in
 * small secondary text, a subdued divider and the accent check.
 */
export const selectFab = tv({
  extend: selectNormal,
  slots: {
    group: 'font-normal tracking-[0.03em] text-on-surface-variant',
    divider: 'my-1.5 border-outline-variant',
    empty: 'tracking-[0.02em]',
  },
  variants: {
    size: {
      xs: { group: 'px-2 py-1 text-[0.625rem]/3' },
      sm: { group: 'px-2 py-1 text-xs/4' },
      md: { group: 'px-3 py-1.5 text-xs/4' },
      lg: { group: 'px-3 py-2 text-xs/4' },
      xl: { group: 'px-4 py-2.5 text-sm/5' },
    },
  },
})
