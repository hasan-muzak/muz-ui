import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const selectNormal = tv({
  slots: {
    // The native control for the form and the browser's checks, which nobody sees.
    native: 'pointer-events-none sr-only bottom-0',
    menu: 'w-(--reka-popper-anchor-width) max-w-(--reka-popper-available-width) min-w-0',
    // Its own limit. The room for the panel is measured later, and until then it would be as tall as all its rows.
    // And the browser must not scroll along when the space above the rows in the page changes.
    list: 'max-h-80 [overflow-anchor:none]',
    // The rows, together, inside what scrolls.
    listbox: 'shrink-0',
    group: 'truncate text-muted not-first:pt-2',
    // Around a divider, so its margins stay inside the row that is measured.
    dividerRow: 'flow-root',
    divider: 'my-1 border-t border-outline-variant',
    empty: 'px-3 py-4 text-center text-on-surface-variant',
    // In forced colours what is selected looks like what is highlighted.
    option: 'forced-colors:has-[>[data-highlighted]]:outline-2 forced-colors:has-[>[data-highlighted]]:-outline-offset-4 forced-colors:has-[>[data-highlighted]]:outline-[HighlightText]',
    box: 'text-on-surface-variant forced-colors:text-inherit',
    // The picture of the selected option, before it.
    avatar: '-me-0.5 [--mz-avatar:calc(var(--mz-field-line)+2px)]',
    trailingIcon: '',
    arrow: 'shrink-0 transition-[rotate] motion-200 ease-standard',
  },
  variants: {
    // Only a few rows: they are all there, and it can be as wide as they need.
    fits: {
      true: { menu: 'w-max max-w-[min(var(--reka-popper-available-width),max(var(--reka-popper-anchor-width),20rem))] min-w-(--reka-popper-anchor-width)' },
    },
    size: {
      xs: { group: 'px-1.5 py-0.5 text-[0.6875rem]/4' },
      sm: { group: 'px-2 py-1 text-[0.6875rem]/4' },
      md: { group: 'px-2.5 py-1.5 text-[0.6875rem]/4' },
      lg: { group: 'px-3 py-2 text-xs/4', empty: 'text-sm/5' },
      xl: { group: 'px-4 py-2.5 text-sm/5', empty: 'text-base/6' },
    },
    open: {
      true: { arrow: 'rotate-180' },
    },
    checked: {
      true: { box: 'text-tone' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
