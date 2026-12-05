import { tv } from '../../utils/tv'

/** Fields one under the other, as far apart as Material's text fields in a form. */
export const formMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-4',
  },
})

/** It has no look of its own: the control inside is the field. */
export const formFieldMaterial = tv({
  slots: {
    root: 'min-w-0',
  },
})
