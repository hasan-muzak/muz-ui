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
    // fabkit Eyebrow sm, as Fab's dropdowns head their groups: 10px bold capitals 0.1em apart.
    group: 'font-bold uppercase tracking-[0.1em] text-on-surface-variant',
    divider: 'my-1.5 border-outline-variant',
    empty: 'tracking-[0.02em]',
  },
  variants: {
    size: {
      xs: { group: 'px-2 pt-2 pb-1 text-[0.625rem]/[0.625rem]' },
      sm: { group: 'px-2 pt-2 pb-1 text-[0.625rem]/[0.625rem]' },
      md: { group: 'px-3 pt-2 pb-1 text-[0.625rem]/[0.625rem]' },
      lg: { group: 'px-3 pt-2 pb-1 text-[0.625rem]/[0.625rem]' },
      xl: { group: 'px-4 pt-2 pb-1 text-[0.625rem]/[0.625rem]' },
    },
  },
})
