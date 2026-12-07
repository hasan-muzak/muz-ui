import { tv } from '../../utils/tv'
import { appLayoutNormal } from './app-layout.normal'

/**
 * Fab app layout. Everything sits on fab.com's page colour; lines between the regions are the
 * 15% border. Inset puts the content on the low surface, 12px round.
 */
export const appLayoutFab = tv({
  extend: appLayoutNormal,
  variants: {
    variant: {
      bordered: {
        navigation: 'border-on-surface/15',
        header: 'border-on-surface/15',
        footer: 'border-on-surface/15',
      },
      inset: { root: 'bg-background [--mz-card-bg:var(--mz-color-background)]', pane: 'bg-surface-container-low [--mz-card-bg:var(--mz-color-surface-container-low)]' },
      plain: { root: 'bg-background [--mz-card-bg:var(--mz-color-background)]', navigation: 'bg-background [--mz-card-bg:var(--mz-color-background)]' },
    },
  },
  compoundVariants: [
    {
      variant: 'inset',
      class: { pane: 'rounded-none' },
    },
    {
      variant: 'inset',
      breakpoint: 'md',
      class: { pane: '@3xl/app:rounded-xl' },
    },
    {
      variant: 'inset',
      breakpoint: 'lg',
      class: { pane: '@5xl/app:rounded-xl' },
    },
    {
      variant: 'inset',
      breakpoint: 'xl',
      class: { pane: '@7xl/app:rounded-xl' },
    },
  ],
})
