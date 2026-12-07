import { tv } from '../../utils/tv'
import { fabMenuNormal } from './fab.normal'

/**
 * Fab FAB menu: the actions as fabkit buttons, 8px corners, no line, a fill that lightens under
 * the pointer. The neutral ones sit on the blurred overlay surface.
 */
export const fabMenuFab = tv({
  extend: fabMenuNormal,
  slots: {
    list: 'gap-2',
    item: 'rounded-md border-transparent tracking-[0.02em] shadow-elevation-2 transition-[background-color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:shadow-elevation-2 data-disabled:opacity-50',
  },
  variants: {
    variant: {
      tonal: { item: 'border-transparent bg-tone-container text-tone backdrop-blur-[2.34rem] hover:bg-tone/35' },
      filled: { item: 'border-transparent bg-tone text-on-tone hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]' },
      surface: { item: 'border-outline-variant bg-surface-container-highest/70 text-on-surface backdrop-blur-[2.34rem] hover:bg-surface-container-highest' },
    },
    size: {
      sm: { item: 'h-8 rounded-sm px-3 text-xs' },
      md: { item: 'h-10 px-4 text-sm' },
      lg: { item: 'h-12 px-5 text-sm' },
    },
  },
})
