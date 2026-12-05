import { tv } from '../../utils/tv'

/** The same as Material's: the theme's button does the rest. */
export const copyButtonNormal = tv({
  slots: {
    root: 'relative inline-flex shrink-0 align-middle',
    button: 'text-on-surface-variant hover:text-on-surface data-copied:text-success',
  },
})
