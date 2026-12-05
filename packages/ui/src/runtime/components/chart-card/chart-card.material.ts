import { tv } from '../../utils/tv'

/**
 * A chart over the width of a card, with what it shows as a label and the totals in its
 * legend. The card is `MCard` and the chart is a chart: these are the parts in between.
 */
export const chartCardMaterial = tv({
  slots: {
    root: '',
    chart: '',
  },
})
