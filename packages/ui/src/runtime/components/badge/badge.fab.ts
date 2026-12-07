import { tv } from '../../utils/tv'
import { badgeNormal } from './badge.normal'

/**
 * Fab badge (fabkit `Badge`). A pill: high emphasis is the palette's 400 colour with its 100
 * colour as text, in medium weight; low emphasis is a 20 % tint in regular weight behind a blur.
 * Heights 16 / 20 / 24 / 28 / 32 with fabkit's UI type and letter spacing for each.
 */
export const badgeFab = tv({
  extend: badgeNormal,
  slots: {
    root: 'rounded-pill',
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone font-medium text-on-tone' },
      tonal: { root: 'bg-tone-container font-normal text-tone backdrop-blur-[2.34rem]' },
      outlined: { root: 'border-outline bg-transparent font-normal text-on-surface' },
    },
    size: {
      xs: { root: 'h-4 gap-0.5 px-1.5 text-[0.625rem]/3 tracking-[0.04em] [--mz-icon-size:0.625rem]' },
      sm: { root: 'h-5 gap-1 px-2 text-[0.6875rem]/4 tracking-[0.03em] [--mz-icon-size:0.75rem]' },
      md: { root: 'h-6 gap-1 px-2.5 text-xs/4 tracking-[0.03em] [--mz-icon-size:0.875rem]' },
      lg: { root: 'h-7 gap-1.5 px-3 text-sm/5 tracking-[0.02em] [--mz-icon-size:1rem]' },
      xl: { root: 'h-8 gap-1.5 px-3.5 text-sm/5 tracking-[0.02em] [--mz-icon-size:1.125rem]' },
    },
  },
})
