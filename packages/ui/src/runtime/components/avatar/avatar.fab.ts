import { tv } from '../../utils/tv'
import { avatarGroupNormal, avatarNormal } from './avatar.normal'

/**
 * Fab avatar (fabkit `Avatar`). Round, on the 15 % fill, letters in medium weight at about half
 * its height. Sizes 20 / 24 / 32 / 40 / 48, fabkit's identity thumbnails.
 */
export const avatarFab = tv({
  extend: avatarNormal,
  slots: {
    root: '[--mz-avatar-font:calc(var(--mz-avatar)*0.44)]',
  },
  variants: {
    variant: {
      tonal: { root: 'text-on-surface', box: 'bg-on-surface/15' },
      outlined: { root: 'text-on-surface', box: 'bg-on-surface/5 after:border-outline' },
      filled: { root: 'text-on-tone', box: 'bg-tone' },
    },
    size: {
      xs: { root: '[--mz-avatar:1.25rem]' },
      sm: { root: '[--mz-avatar:1.5rem]' },
      md: { root: '[--mz-avatar:2rem]' },
      lg: { root: '[--mz-avatar:2.5rem]' },
      xl: { root: '[--mz-avatar:3rem]' },
    },
    content: {
      image: { box: 'bg-on-surface/15' },
    },
  },
})

/** Fab avatar group: the list of the rest spaced as fabkit's menus, names in the primary text. */
export const avatarGroupFab = tv({
  extend: avatarGroupNormal,
  slots: {
    list: 'gap-3',
    listItem: 'gap-3 tracking-[0.01em]',
    rest: 'text-on-surface-variant',
  },
})
