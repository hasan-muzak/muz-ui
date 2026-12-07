import { tv } from '../../utils/tv'
import { fileIconNormal } from './file-icon.normal'

/** Fab file icon: the sheet on the raised surface with a 35 % line, the format on a round label. */
export const fileIconFab = tv({
  extend: fileIconNormal,
  slots: {
    paper: 'fill-surface-container stroke-outline',
    format: 'rounded-[calc(var(--mz-file)*0.12)] tracking-[0.02em]',
  },
})
