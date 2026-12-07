import { tv } from '../../utils/tv'
import { dividerNormal } from './divider.normal'

/**
 * Fab divider (fabkit `Divider--subtle`): a 1px line in the 15% border colour, as between the
 * sections of fab.com's menus and footer.
 */
export const dividerFab = tv({
  extend: dividerNormal,
  slots: {
    root: 'border-on-surface/15 text-on-surface-variant',
  },
  variants: {
    labelled: {
      true: { root: 'before:border-on-surface/15 after:border-on-surface/15' },
    },
  },
})
