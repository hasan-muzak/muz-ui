import { tv } from '../../utils/tv'
import { timelineItemNormal } from './timeline.normal'

/**
 * Fab timeline item, after the activity lists of fab.com: lines of 10 % white, dots on the
 * accent's 20 % tint, cards on the raised low surface with 12px corners and no shadow.
 */
export const timelineItemFab = tv({
  extend: timelineItemNormal,
  slots: {
    title: 'font-medium tracking-[0.01em]',
    time: 'tracking-[0.03em]',
  },
  variants: {
    variant: {
      card: { content: 'rounded-xl border-outline-variant bg-surface-container-low' },
    },
  },
  compoundVariants: [
    {
      dotVariant: 'tonal',
      kind: 'empty',
      class: { dot: 'bg-tone-container' },
    },
    {
      dotVariant: 'tonal',
      kind: 'full',
      class: { dot: 'bg-tone-container text-tone' },
    },
    {
      dotVariant: 'outlined',
      kind: 'full',
      class: { dot: 'border-outline text-on-surface' },
    },
  ],
})
