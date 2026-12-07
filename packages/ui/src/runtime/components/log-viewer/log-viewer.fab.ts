import { tv } from '../../utils/tv'
import { logViewerNormal } from './log-viewer.normal'

/**
 * Fab log viewer: column titles in the secondary text on the 5 % fill, rows that lighten by
 * 5 % under the pointer (fabkit's list rows), round sources and detail tabs with 6px corners.
 */
export const logViewerFab = tv({
  extend: logViewerNormal,
  slots: {
    title: 'tracking-[0.01em]',
    columns: 'border-outline-variant bg-on-surface/5 tracking-[0.04em] text-on-surface-variant',
    entry: 'transition-[background-color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    source: 'rounded-pill bg-on-surface/10 px-1.5 inset-ring-0',
    detailTab: 'rounded-sm px-2',
    field: 'rounded-sm',
    jump: 'shadow-elevation-3',
    footer: 'border-outline-variant',
  },
})
