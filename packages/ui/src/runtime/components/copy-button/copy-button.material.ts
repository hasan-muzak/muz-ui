import { tv } from '../../utils/tv'

/**
 * A button that copies a value. In the text's quieter colour, as it sits beside what it copies;
 * the check that says it copied is in the success colour.
 */
export const copyButtonMaterial = tv({
  slots: {
    root: 'relative inline-flex shrink-0 align-middle',
    button: 'text-on-surface-variant hover:text-on-surface data-copied:text-success',
  },
})
