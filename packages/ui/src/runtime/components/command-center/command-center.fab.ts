import { tv } from '../../utils/tv'
import { commandCenterNormal } from './command-center.normal'

/**
 * Fab command center: fabkit's search over the blurred material of a menu. A 48px search line
 * (input-area-standard-lg), rows and tiles with 8px corners that fill white 15% when
 * highlighted, section headings in fabkit's small secondary text, and neutral icon boxes in
 * place of tinted ones.
 */
export const commandCenterFab = tv({
  extend: commandCenterNormal,
  slots: {
    root: [
      'tracking-[0.02em]',
      '[&_:has(>[data-mz-action])]:rounded-md',
      '[&_:has(>[data-mz-action][data-highlighted])]:bg-on-surface/15',
    ],
    header: 'h-12 border-outline-variant px-3',
    input: 'text-base/6 tracking-[0.01em]',
    chips: 'border-outline-variant px-4',
    side: 'w-56 gap-1 border-outline-variant p-2',
    sideItem: 'h-10 rounded-md px-3 hover:bg-on-surface/15 data-active:bg-on-surface/15 data-active:text-on-surface',
    sections: 'py-2',
    group: 'gap-0.5 px-2',
    groupLabel: 'px-3 pt-2 pb-1 text-xs/4 font-normal tracking-[0.03em] text-on-surface-variant',
    circle: 'rounded-md bg-on-surface/10 text-on-surface',
    more: 'text-tone',
    tile: 'rounded-lg data-highlighted:bg-on-surface/15',
    tileIcon: 'rounded-lg bg-on-surface/10 text-on-surface',
    footer: 'border-outline-variant tracking-[0.03em]',
  },
  variants: {
    inline: {
      true: { root: 'rounded-2xl border-outline-variant bg-surface-container-highest/70 shadow-elevation-5 backdrop-blur-[3.125rem]' },
    },
  },
})
