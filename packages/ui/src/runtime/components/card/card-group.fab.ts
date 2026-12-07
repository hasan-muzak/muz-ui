import { tv } from '../../utils/tv'
import { cardGroupNormal } from './card.normal'

/** Fab card group: joined cards share one box with the card's 12px corners and flat fills. */
export const cardGroupFab = tv({
  extend: cardGroupNormal,
  variants: {
    joined: {
      true: 'rounded-xl',
    },
  },
  compoundVariants: [
    {
      joined: true,
      variant: ['outlined', 'tonal'],
      class: 'border-outline-variant bg-surface-container-low shadow-none [--mz-card-bg:var(--mz-color-surface-container-low)]',
    },
    { joined: true, variant: 'elevated', class: 'border-outline-variant bg-surface-container shadow-elevation-2 [--mz-card-bg:var(--mz-color-surface-container)]' },
    { joined: true, variant: 'filled', class: 'border-transparent bg-surface-container shadow-none [--mz-card-bg:var(--mz-color-surface-container)]' },
  ],
})
