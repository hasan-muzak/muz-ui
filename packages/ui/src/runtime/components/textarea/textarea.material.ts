import { tv } from '../../utils/tv'

/**
 * What a textarea adds to the field around it. `resize="auto"` puts the text twice in one cell
 * of a grid: once seen in the textarea, once unseen in `mirror`, which gives the cell its
 * height, with no measuring and also on the server.
 */
export const textareaMaterial = tv({
  slots: {
    area: 'relative grid min-w-0 grow',
    mirror: 'invisible col-start-1 row-start-1 mt-(--mz-field-top,0px) max-h-(--mz-max-height,none) min-h-(--mz-min-height) overflow-hidden wrap-break-word whitespace-pre-wrap',
    input: 'col-start-1 row-start-1 resize-none',
  },
  variants: {
    resize: {
      auto: {},
      vertical: { input: 'resize-y' },
      none: {},
    },
    /** Grows with no end, so it never scrolls. */
    endless: {
      true: { input: 'overflow-hidden' },
    },
  },
})
