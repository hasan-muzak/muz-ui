import { tv } from '../../utils/tv'
import { accordionNormal } from './accordion.normal'

/**
 * Fab accordion (fabkit `Collapse`). Sections are split by the 15% line; a header fills with the
 * 15% wash on hover and goes back on press. The open marker turns the primary text colour, not
 * the accent. Outlined is a 15% line on the page, tonal the 5% wash, elevated a raised surface.
 */
export const accordionFab = tv({
  extend: accordionNormal,
  slots: {
    root: 'rounded-lg',
    trigger: 'tracking-[0.02em] transition-[background-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:bg-on-surface/15 active:bg-on-surface/10',
    icon: 'motion-75 group-data-[state=open]/trigger:text-on-surface',
    title: 'font-bold',
    indicator: 'group-data-[state=open]/trigger:text-on-surface',
  },
  variants: {
    separated: {
      false: { item: 'border-on-surface/15' },
    },
  },
  compoundVariants: [
    {
      variant: 'outlined',
      separated: false,
      class: { root: 'border-on-surface/15 bg-transparent' },
    },
    {
      variant: 'outlined',
      separated: true,
      class: { item: 'border-on-surface/15 bg-transparent' },
    },
    {
      variant: 'tonal',
      separated: false,
      class: { root: 'bg-on-surface/5', item: 'border-on-surface/10' },
    },
    {
      variant: 'tonal',
      separated: true,
      class: { item: 'bg-on-surface/5' },
    },
    {
      variant: 'elevated',
      separated: false,
      class: { root: 'border-transparent bg-surface-container' },
    },
    {
      variant: 'elevated',
      separated: true,
      class: { item: 'border-transparent bg-surface-container' },
    },
  ],
})
