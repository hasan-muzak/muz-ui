import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const popoverNormal = tv({
  slots: {
    root: 'relative z-50 flex max-h-(--reka-popover-content-available-height) max-w-(--reka-popover-content-available-width) flex-col rounded-md border border-outline-variant bg-surface-bright [--mz-card-bg:var(--mz-color-surface-bright)] shadow-elevation-4 text-start text-sm/5 text-on-surface outline-hidden',
    inner: 'flex min-h-0 grow flex-col',
    // The lines appear while content is scrolled under the header or the actions.
    header: 'flex shrink-0 items-start gap-2.5 border-b border-transparent px-4 pt-3 pb-1 transition-colors motion-150 last:pb-3 data-divided:border-outline-variant',
    icon: 'flex shrink-0 text-tone [--mz-icon-size:1.25rem]',
    iconSymbol: '',
    text: 'min-w-0 wrap-break-word',
    title: 'font-semibold',
    description: ['text-on-surface-variant not-first:mt-1', ...RICH_TEXT],
    // One padding for all cases, so that `p-0` is enough for content that brings its own.
    body: 'min-h-0 grow overflow-y-auto overscroll-contain rounded-[inherit] px-4 py-3 wrap-break-word',
    actions: 'mt-auto flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-transparent px-3 pt-1 pb-3 transition-colors motion-150 data-divided:border-outline-variant',
    close: 'absolute end-2 top-2 size-7 inline-flex cursor-pointer items-center justify-center rounded-sm text-on-surface-variant focus-ring select-none [--mz-icon-size:1.125rem]',
    closeIcon: 'relative',
    arrow: 'overflow-visible fill-surface stroke-outline-variant',
  },
  variants: {
    size: {
      auto: { root: 'w-max max-w-[min(var(--reka-popover-content-available-width),20rem)]' },
      xs: { root: 'w-44' },
      sm: { root: 'w-56' },
      md: { root: 'w-80' },
      lg: { root: 'w-112' },
      xl: { root: 'w-144' },
      trigger: { root: 'w-(--reka-popover-trigger-width)' },
    },
    hasIcon: {
      true: {},
    },
    // Keeps the text clear of the close button.
    hasClose: {
      true: { header: 'pe-11', body: 'pe-11' },
    },
    hasArrow: {
      true: { root: 'drop-elevation-4' },
    },
    animated: {
      true: {
        root: 'origin-(--reka-popover-content-transform-origin) data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
      },
    },
  },
  defaultVariants: {
    size: 'auto',
  },
})
