import { tv } from '../../utils/tv'
import { stepperNormal } from './stepper.normal'

/**
 * Fab stepper. The line and the ring of a step to come are the 15% border; a step reached is
 * filled with the accent. Labels are bold in the primary colour, those to come in the secondary
 * one. Tonal steps are 5% washes, the open one 15%.
 */
export const stepperFab = tv({
  extend: stepperNormal,
  slots: {
    step: 'tracking-[0.02em]',
    indicator: 'font-bold motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    label: 'font-bold motion-75',
  },
  variants: {
    variant: {
      line: { connector: 'bg-on-surface/15' },
      arrow: { connector: 'text-outline' },
    },
    state: {
      upcoming: { indicator: 'border-on-surface/15' },
    },
    disabled: {
      true: { step: 'opacity-50' },
    },
  },
  compoundVariants: [
    {
      variant: 'tonal',
      current: false,
      class: { step: 'bg-on-surface/5' },
    },
    {
      variant: 'tonal',
      current: true,
      class: { step: 'bg-on-surface/15' },
    },
  ],
})
