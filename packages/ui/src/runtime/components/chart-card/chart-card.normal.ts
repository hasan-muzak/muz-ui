import { tv } from '../../utils/tv'

/**
 * A chart over the width of a card, with what it shows as a label and the totals in its
 * legend. The card is `MCard` and the chart is a chart: these are the parts in between.
 * Provisional, as the rest of the theme.
 */
export const chartCardNormal = tv({
  slots: {
    root: '',
    info: 'relative ms-1 inline-flex size-4 cursor-help items-center justify-center rounded-pill align-[-0.1875rem] text-on-surface-variant outline-none focus-ring hover:text-on-surface [--mz-icon-size:0.875rem]',
    chart: '',
  },
})
