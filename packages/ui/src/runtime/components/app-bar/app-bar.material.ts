import { tv } from '../../utils/tv'

/**
 * Material 3 small top app bar: a button for the navigation, the title, and actions at the
 * end. 56px and not 64, as tight as the other controls; the title is title-large.
 */
export const appBarMaterial = tv({
  slots: {
    root: 'flex h-14 min-w-0 shrink-0 items-center gap-2 px-4 text-on-surface',
    menu: '-ms-2',
    title: 'flex min-w-0 grow items-center gap-2 truncate text-sm/5 font-medium',
    actions: '-me-2 flex shrink-0 items-center gap-1',
  },
})
