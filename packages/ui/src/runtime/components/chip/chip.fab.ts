import { tv } from '../../utils/tv'
import { chipNormal } from './chip.normal'

/** Shown by a selected chip: fabkit's strong fill, white with dark text, as its filter pills. */
const SELECTED = 'selected:border-transparent selected:bg-on-surface selected:text-surface selected:[--mz-chip-icon:var(--mz-color-surface)] selected:hover:bg-on-surface/80'

/**
 * Fab chip (fabkit selection pills and `ToggleButton`). Round, regular weight, a 15 % fill
 * that goes to 35 % under the pointer; selected, the pill turns white with dark text. No shadows.
 * Heights 20 / 24 / 32 / 40 / 48, as fabkit's selection areas. The remove button is the round
 * `XButton`.
 */
export const chipFab = tv({
  extend: chipNormal,
  slots: {
    root: 'rounded-pill font-normal tracking-[0.02em] shadow-none transition-[background-color,border-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    remove: 'rounded-full bg-on-surface/15 text-on-surface-variant hover:bg-on-surface/35 hover:text-on-surface active:bg-on-surface/15 [--mz-icon-size:0.625rem]',
  },
  variants: {
    variant: {
      outlined: { root: `border-outline bg-transparent text-on-surface shadow-none hover:border-on-surface/65 hover:bg-transparent ${SELECTED}` },
      tonal: { root: `bg-on-surface/15 text-on-surface hover:bg-on-surface/35 ${SELECTED}` },
      elevated: { root: `border-transparent bg-surface-container-highest/70 text-on-surface shadow-none backdrop-blur-[2.34rem] hover:bg-surface-container-low/70 ${SELECTED}` },
      text: { root: 'text-on-surface hover:bg-on-surface/15 selected:bg-on-surface/15 selected:text-on-surface selected:hover:bg-on-surface/35' },
    },
    size: {
      xs: { root: 'h-5 text-[0.6875rem]/4', action: 'px-2' },
      sm: { root: 'h-6 text-xs/4', action: 'px-2.5' },
      md: { root: 'h-8 text-sm/5', action: 'px-3.5' },
      lg: { root: 'h-10 text-sm/5', action: 'px-4.5' },
      xl: { root: 'h-12 text-base/6', action: 'px-5' },
    },
  },
  compoundVariants: [
    {
      variant: 'tonal',
      colored: true,
      class: { root: 'bg-tone-container text-tone hover:bg-tone/35' },
    },
    {
      variant: 'outlined',
      colored: true,
      selectable: false,
      class: { root: 'border-tone/40 text-tone' },
    },
    {
      variant: 'elevated',
      colored: true,
      selectable: false,
      class: { root: 'text-tone' },
    },
    {
      variant: 'text',
      colored: true,
      selectable: false,
      class: { root: 'text-tone hover:bg-tone/15' },
    },
  ],
})
