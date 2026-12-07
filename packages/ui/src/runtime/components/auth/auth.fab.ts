import { tv } from '../../utils/tv'
import { authNormal } from './auth.normal'

/**
 * Fab sign-in: the card is a fabkit dialog panel, the low container on the subdued line with a
 * 16px corner. The mark is a 10px tile of the accent at 20%, links are the accent without weight,
 * and the secondary text is a step quieter, as on fab.com's account screens.
 */
export const authFab = tv({
  extend: authNormal,
  slots: {
    visual: 'bg-surface-container-low',
    art: 'bg-surface-container-low',
    brand: 'font-bold',
    mark: 'rounded-lg border-transparent bg-tone/20',
    title: 'font-bold tracking-normal',
    link: 'rounded-xs font-normal underline-offset-2 hover:text-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
    links: 'text-on-surface-variant',
  },
  variants: {
    layout: {
      card: {
        root: 'bg-surface',
        card: 'rounded-2xl border-outline-variant bg-surface-container-low',
      },
      split: {
        root: 'bg-surface',
      },
      cover: {
        card: 'rounded-2xl border-outline-variant bg-surface-container-low/80 backdrop-blur-(--mz-fab-blur) shadow-elevation-3',
      },
      plain: {},
    },
  },
})
