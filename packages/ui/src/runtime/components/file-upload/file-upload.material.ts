import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/** Not a Material component. The lines and colours are those of an outlined field. */
export const fileUploadMaterial = tv({
  slots: {
    root: 'group/upload flex w-full min-w-0 flex-col text-sm/5 text-on-surface',
    label: 'mb-1.5 self-start font-medium select-none group-data-disabled/upload:text-on-surface/38 group-data-invalid/upload:text-error',
    /** The star of a `required` field. */
    required: 'text-error',
    /** The native input covers it, so every press is one on the input. */
    zone: 'group/zone relative isolate flex focus-ring has-[>input:focus-visible]:outline-(--mz-focus-ring-color)',
    input: 'absolute inset-0 z-1 size-full cursor-pointer opacity-0 file:cursor-pointer disabled:pointer-events-none',
    icon: 'shrink-0 text-on-surface-variant transition-colors motion-150 group-data-dragging/zone:text-tone',
    text: 'flex min-w-0 flex-col',
    title: 'font-medium pointer-coarse:hidden',
    hint: 'text-on-surface-variant',
    button: 'pointer-events-none',
    support: 'flex flex-col gap-1 not-empty:pt-1.5',
    description: ['text-on-surface-variant group-data-disabled/upload:text-on-surface/38', ...RICH_TEXT, '[&_a]:text-tone'],
    error: 'flex min-w-0 animate-fade-in items-start gap-1 wrap-anywhere text-error [--mz-icon-size:1rem]',
    list: 'm-0 flex list-none flex-col gap-2 p-0 pt-3',
    file: 'relative flex min-w-0 animate-fade-in items-center gap-3 rounded-md border border-outline-variant',
    thumb: 'flex shrink-0 items-center justify-center overflow-hidden rounded-sm',
    preview: 'size-full object-cover',
    // The name and the line below it.
    details: 'min-w-0 grow',
    name: 'truncate font-medium [a&]:rounded-xs [a&]:focus-ring [a&]:hover:underline',
    meta: 'flex min-w-0 items-center min-h-[1lh] gap-1.5 text-on-surface-variant tabular-nums [--mz-icon-size:0.875rem]',
    size: 'shrink-0 font-mono text-[0.6875rem] whitespace-nowrap',
    /** What is said of a file instead of its size, such as Waiting. */
    note: 'truncate',
    doneIcon: 'text-success',
    actions: 'ms-auto flex shrink-0 items-center',
    progress: 'min-w-9 grow',
    /** The button that takes a file away, with a circle around it. */
    remove: 'relative flex items-center justify-center',
    circle: 'pointer-events-none absolute',
  },
  variants: {
    variant: {
      area: { zone: 'flex-col items-center text-center', text: 'items-center gap-0.5' },
      row: { zone: 'items-center gap-3', button: 'ms-auto', text: 'gap-0.5' },
      button: { zone: 'w-fit max-w-full items-center gap-3 rounded-full' },
    },
    /** What is in the zone is the app's own. */
    custom: {
      true: { root: 'w-fit max-w-full' },
      false: {},
    },
    size: {
      xs: {
        root: 'text-xs/4',
        file: 'p-1.5',
        thumb: 'size-5',
        meta: 'text-[0.6875rem]/4',
        hint: 'text-[0.6875rem]/4',
        support: 'text-[0.6875rem]/4',
      },
      sm: { file: 'p-2', thumb: 'size-6' },
      md: { file: 'p-2.5', thumb: 'size-9' },
      lg: {
        root: 'text-sm/5',
        file: 'p-3',
        thumb: 'size-10',
        meta: 'text-xs/4',
        hint: 'text-xs/4',
        support: 'text-xs/4',
      },
      xl: {
        root: 'text-base/6',
        file: 'p-4',
        thumb: 'size-12',
        meta: 'text-sm/5',
        hint: 'text-sm/5',
        support: 'text-sm/5',
      },
    },
    readonly: {
      true: { list: 'pt-0' },
    },
    disabled: {
      true: { icon: 'text-on-surface/38', title: 'text-on-surface/38', hint: 'text-on-surface/38' },
    },
  },
  compoundVariants: [
    {
      variant: ['area', 'row'],
      custom: false,
      class: {
        zone: [
          'rounded-md border border-dashed border-outline transition-[background-color,border-color] motion-150 ease-standard',
          'not-data-disabled:hover:border-on-surface-variant not-data-disabled:hover:bg-row-hover',
          'group-data-invalid/upload:border-error data-disabled:border-outline-variant',
          'data-dragging:border-tone! data-dragging:bg-tone-tint! forced-colors:data-dragging:border-[Highlight]!',
        ],
      },
    },
    {
      variant: 'area',
      custom: false,
      size: 'xs',
      class: { zone: 'gap-2 p-3', icon: '[--mz-icon-size:1.125rem]' },
    },
    {
      variant: 'area',
      custom: false,
      size: 'sm',
      class: { zone: 'gap-2 p-4', icon: '[--mz-icon-size:1.25rem]' },
    },
    {
      variant: 'area',
      custom: false,
      size: 'md',
      class: { zone: 'gap-3 p-6', icon: '[--mz-icon-size:1.5rem]' },
    },
    {
      variant: 'area',
      custom: false,
      size: 'lg',
      class: { zone: 'gap-4 p-8', icon: '[--mz-icon-size:2rem]' },
    },
    {
      variant: 'area',
      custom: false,
      size: 'xl',
      class: { zone: 'gap-5 p-10', icon: '[--mz-icon-size:2.5rem]' },
    },
    {
      variant: 'row',
      custom: false,
      size: 'xs',
      class: { zone: 'p-1.5 ps-2.5', icon: '[--mz-icon-size:0.875rem]' },
    },
    {
      variant: 'row',
      custom: false,
      size: 'sm',
      class: { zone: 'p-2 ps-3', icon: '[--mz-icon-size:1rem]' },
    },
    {
      variant: 'row',
      custom: false,
      size: 'md',
      class: { zone: 'p-3 ps-4', icon: '[--mz-icon-size:1.25rem]' },
    },
    {
      variant: 'row',
      custom: false,
      size: 'lg',
      class: { zone: 'p-4 ps-5', icon: '[--mz-icon-size:1.5rem]' },
    },
    {
      variant: 'row',
      custom: false,
      size: 'xl',
      class: { zone: 'p-5 ps-6', icon: '[--mz-icon-size:1.75rem]' },
    },
  ],
  defaultVariants: {
    variant: 'area',
    size: 'md',
  },
})
