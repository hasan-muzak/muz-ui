import { tv } from '../../utils/tv'

/** Fields one under the other. Provisional, as all of the Normal theme. */
export const formNormal = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-4',
  },
})

/** It has no look of its own: the control inside is the field. */
export const formFieldNormal = tv({
  slots: {
    root: 'min-w-0',
  },
})
