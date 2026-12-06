import { tv } from '../../utils/tv'

/** Material 3 divider: one line in `outline-variant`. */
export const dividerMaterial = tv({
  slots: {
    root: 'shrink-0 border-outline-variant text-sm/5 text-on-surface-variant',
    label: 'min-w-0 shrink-0 wrap-break-word',
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: { root: 'self-stretch' },
    },
    labelled: {
      true: { root: 'flex items-center gap-3 before:border-outline-variant before:opacity-[var(--mz-divider-opacity,1)] after:border-outline-variant after:opacity-[var(--mz-divider-opacity,1)]' },
      false: { root: 'opacity-[var(--mz-divider-opacity,1)]' },
    },
    align: {
      start: {},
      center: {},
      end: {},
    },
    inList: {
      true: { root: 'my-1' },
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      labelled: false,
      class: { root: 'border-t' },
    },
    {
      orientation: 'vertical',
      labelled: false,
      class: { root: 'border-s' },
    },
    {
      orientation: 'horizontal',
      labelled: true,
      class: { root: 'before:grow before:border-t after:grow after:border-t' },
    },
    {
      orientation: 'vertical',
      labelled: true,
      class: { root: 'flex-col before:grow before:border-s after:grow after:border-s' },
    },
    {
      labelled: true,
      align: 'start',
      class: { root: 'before:hidden' },
    },
    {
      labelled: true,
      align: 'end',
      class: { root: 'after:hidden' },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    align: 'center',
  },
})
