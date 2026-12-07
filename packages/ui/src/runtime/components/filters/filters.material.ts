import { tv } from '../../utils/tv'

/**
 * Filters of a list: a button with a panel of every filter, and a tag for each one that is
 * set. Material has no component for it; the tags are its input chips, the controls in the
 * panel its own. A pinned filter that is not set is a dashed tag that adds it.
 */
export const filtersMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap items-center gap-2',
    trigger: '',
    count: 'ms-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-pill bg-primary px-1 text-[0.625rem]/none font-medium text-on-primary',
    /** The number in it, trimmed to its capitals so it sits in the middle. */
    countText: 'text-trim-cap',
    chip: 'max-w-full',
    // A filter that can be added: the line says there is a place for it.
    add: 'border-dashed text-on-surface-variant',
    clear: '',
    sections: 'flex flex-col',
    section: 'flex flex-col gap-2 border-b border-outline-variant py-3 first:pt-0 last:border-b-0 last:pb-0',
    sectionHeader: 'flex min-h-7 items-center justify-between gap-2',
    sectionTitle: 'flex min-w-0 grow items-center gap-1.5 text-sm/5 font-medium text-on-surface',
    toggle: '-mx-1 flex min-w-0 grow cursor-pointer items-center gap-1.5 rounded-xs px-1 text-start outline-none focus-ring [&_[data-mz-icon]]:text-on-surface-variant',
    sectionCount: 'inline-flex h-4 min-w-4 items-center justify-center rounded-pill bg-surface-container-highest px-1 text-[0.625rem]/none font-medium text-on-surface-variant',
    sectionCountText: 'text-trim-cap',
    /** The name of a filter in its section's title. */
    sectionLabel: 'min-w-0 truncate',
    /** The arrow of a `collapsible` section. */
    toggleIcon: 'ms-auto',
    sectionDescription: 'mb-2 text-[0.6875rem]/4 text-on-surface-variant',
    reset: '-my-1 -me-2',
    editor: 'min-w-0',
  },
})
