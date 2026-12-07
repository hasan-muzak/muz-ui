import { tv } from '../../utils/tv'
import { cardNormal, cardSectionNormal } from './card.normal'

/**
 * Fab card (fabkit `Surface`). Flat raised fills instead of shadows: elevated-low (#18181c)
 * for an outlined card, elevated-medium for a filled one, a hairline of 10 % white, 12px
 * corners. A card that can be pressed draws its line in 65 % white on hover, as fabkit's
 * interactive surface does.
 */
export const cardFab = tv({
  extend: cardNormal,
  slots: {
    root: 'rounded-xl transition-[border-color,background-color] motion-150 ease-[cubic-bezier(0.45,0,0.55,1)]',
  },
  variants: {
    titleVariant: {
      title: { title: 'font-semibold tracking-[-0.005em]' },
      label: { title: 'font-medium text-on-surface-variant' },
    },
    layout: {
      plain: {},
      layered: { panel: 'rounded-lg' },
      outside: { panel: 'rounded-xl' },
    },
  },
  compoundVariants: [
    {
      variant: 'outlined',
      layout: 'plain',
      class: { root: 'border-on-surface/15 bg-transparent shadow-none [--mz-card-bg:var(--mz-color-surface)]' },
    },
    {
      variant: 'elevated',
      layout: 'plain',
      class: { root: 'border-outline-variant bg-surface-container shadow-elevation-2 [--mz-card-bg:var(--mz-color-surface-container)]' },
    },
    {
      variant: 'filled',
      layout: 'plain',
      // fabkit's product card: fill-faint with a border-faint line.
      class: { root: 'border-on-surface/5 bg-on-surface/5 shadow-none [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    },
    {
      variant: 'outlined',
      layout: ['layered', 'outside'],
      class: { panel: 'border-outline-variant bg-surface-container-low shadow-none [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    },
    {
      variant: 'elevated',
      layout: ['layered', 'outside'],
      class: { panel: 'border-outline-variant bg-surface-container shadow-elevation-2 [--mz-card-bg:var(--mz-color-surface-container)]' },
    },
    {
      variant: 'filled',
      layout: ['layered', 'outside'],
      class: { panel: 'border-transparent bg-surface-container shadow-none [--mz-card-bg:var(--mz-color-surface-container)]' },
    },
    {
      pressable: true,
      layout: 'plain',
      class: { root: 'hover:border-on-surface/65' },
    },
    {
      layout: 'layered',
      class: { root: 'rounded-xl border-outline-variant bg-surface' },
    },
  ],
})

/** Fab card section: hairlines of 10 % white, titles as the card's. */
export const cardSectionFab = tv({
  extend: cardSectionNormal,
  slots: {
    root: 'border-outline-variant',
    title: 'font-semibold tracking-[-0.005em]',
  },
})
