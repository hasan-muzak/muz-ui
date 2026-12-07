import { tv } from '../../utils/tv'
import { tagGroupNormal, tagNormal } from './tag.normal'

/**
 * Fab tag (fabkit `Tag`). A pill in regular weight on a 15 % fill that goes to 35 % under the
 * pointer and back when pressed; 24px tall by default, 32px large. The remove button is
 * fabkit's `XButton`: round, on its own subtle fill.
 */
export const tagFab = tv({
  extend: tagNormal,
  slots: {
    root: 'rounded-pill font-normal tracking-[0.03em] transition-[background-color,border-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    name: 'font-medium after:bg-current/20',
    remove: 'rounded-full bg-on-surface/15 text-on-surface-variant opacity-100 hover:bg-on-surface/35 hover:text-on-surface active:bg-on-surface/15 [--mz-icon-size:0.625rem]',
  },
  variants: {
    variant: {
      tonal: { root: 'bg-tone-container text-on-tone-container' },
      outlined: { root: 'border-outline bg-transparent text-on-surface' },
      filled: { root: 'bg-tone text-on-tone' },
    },
    size: {
      xs: { root: 'h-4 text-[0.625rem]/3', action: 'gap-0.5 px-1.5' },
      sm: { root: 'h-5 text-[0.6875rem]/4', action: 'gap-1 px-2' },
      md: { root: 'h-6 text-xs/4', action: 'gap-1 px-2.5' },
      lg: { root: 'h-8 text-sm/[1.4] tracking-[0.02em]', action: 'gap-1.5 px-3.5' },
      xl: { root: 'h-10 text-sm/[1.4] tracking-[0.02em]', action: 'gap-2 px-4' },
    },
    pressable: {
      true: { root: 'has-[[data-mz-action]:hover]:bg-on-surface/35 has-[[data-mz-action]:active]:bg-on-surface/15' },
    },
  },
})

/** Fab tag group: fabkit spaces its tag lists by 4 to 12px, a little wider than Normal. */
export const tagGroupFab = tv({
  extend: tagGroupNormal,
  variants: {
    size: {
      xs: { root: 'gap-1' },
      sm: { root: 'gap-1.5' },
      md: { root: 'gap-2' },
      lg: { root: 'gap-2.5' },
      xl: { root: 'gap-3' },
    },
  },
})
