import { tv } from '../../utils/tv'
import { buttonNormal } from './button.normal'

/**
 * Fab button (fabkit `Button`). Flat fills that lighten on hover and go back on press, no
 * shadow, a 2px outline 2px away for focus, half opacity when disabled. The variants map onto
 * fabkit's: filled → primary, tonal → secondary, outlined → outline, text → ghost,
 * elevated → blurry. Heights 28 / 32 / 40 / 48 / 56 with fabkit's corner for each height.
 */
export const buttonFab = tv({
  extend: buttonNormal,
  slots: {
    root: [
      'rounded-md border-transparent font-medium tracking-[0.02em] shadow-none',
      'transition-[background-color,border-color,color,opacity] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
      'data-disabled:opacity-50',
    ],
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone text-on-tone shadow-none hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)] active:bg-tone' },
      tonal: { root: 'bg-on-surface/15 text-on-surface hover:bg-on-surface/35 active:bg-on-surface/15' },
      elevated: { root: 'border-transparent bg-surface-container-highest/70 text-on-surface shadow-none backdrop-blur-[2.34rem] hover:bg-surface-container-low/70 active:bg-surface-container-highest/70' },
      outlined: { root: 'border-outline bg-transparent text-on-surface hover:border-on-surface/65 hover:bg-transparent active:border-outline active:bg-transparent' },
      text: { root: 'bg-transparent text-on-surface hover:bg-on-surface/15 active:bg-transparent' },
    },
    size: {
      xs: { root: 'h-6 gap-1.5 rounded-xs px-2 text-xs/[1.3] tracking-[0.03em] [--mz-icon-size:1rem]' },
      sm: { root: 'h-8 gap-1.5 rounded-sm px-3 text-sm [--mz-icon-size:1.125rem]' },
      md: { root: 'h-10 gap-2 rounded-md px-4 text-sm [--mz-icon-size:1.25rem]' },
      lg: { root: 'h-12 gap-2 rounded-lg px-5 text-sm [--mz-icon-size:1.25rem]' },
      xl: { root: 'h-14 gap-2 rounded-xl px-6 text-base [--mz-icon-size:1.5rem]' },
    },
  },
})
