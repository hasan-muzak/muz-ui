import { tv } from '../../utils/tv'

/** Normal app bar. Provisional: the slots are Material's. */
export const appBarNormal = tv({
  slots: {
    root: 'flex h-13 min-w-0 shrink-0 items-center gap-2 px-4 text-on-surface',
    menu: '-ms-2',
    title: 'flex min-w-0 grow items-center gap-2 truncate text-base/6 font-medium',
    actions: '-me-2 flex shrink-0 items-center gap-1',
  },
})
