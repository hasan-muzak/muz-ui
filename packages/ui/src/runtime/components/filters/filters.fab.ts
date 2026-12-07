import { tv } from '../../utils/tv'
import { filtersNormal } from './filters.normal'

/**
 * Fab filters. The counts are fabkit `Counter`s: bold, a full round, the one on the button in
 * the contrast colours (light on dark), the one of a section the 15% secondary fill. Sections
 * are divided by the subdued line and their titles are medium, as fabkit's facet headings.
 */
export const filtersFab = tv({
  extend: filtersNormal,
  slots: {
    count: 'h-4 min-w-4 bg-on-surface px-1 text-[0.625rem]/none font-bold text-surface',
    add: 'border-outline text-on-surface-variant',
    section: 'border-outline-variant py-4',
    sectionTitle: 'font-medium',
    toggle: 'rounded-sm',
    sectionCount: 'bg-on-surface/15 font-bold text-on-surface',
    sectionDescription: 'text-xs/4',
  },
})
