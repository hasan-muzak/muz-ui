import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const accordionNormal = tv({
  slots: {
    root: 'w-full rounded-md text-start text-on-surface',
    /** Inside the root, around the items: it hands their settings on. */
    items: 'rounded-[inherit]',
    item: 'min-w-0',
    inner: 'rounded-[inherit]',
    // Corners are passed down to the trigger, so its state layer and focus ring
    // follow the container without clipping what is inside the panel.
    header: 'flex items-stretch rounded-[inherit] data-[state=open]:rounded-b-none',
    trigger: [
      'group/trigger relative flex min-w-0 grow cursor-pointer items-center rounded-[inherit] text-start',
      'focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)]',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
      'transition-colors motion-150 hover:bg-row-hover active:bg-row-pressed',
    ],
    icon: 'flex shrink-0 text-on-surface-variant transition-colors motion-200 group-data-disabled/trigger:text-inherit group-data-[state=open]/trigger:text-tone',
    text: 'min-w-0 grow wrap-break-word',
    title: 'block font-medium',
    description: 'block text-on-surface-variant group-data-disabled/trigger:text-inherit',
    trailing: 'flex shrink-0 items-center gap-2 text-sm text-on-surface-variant group-data-disabled/trigger:text-inherit',
    indicator: 'flex shrink-0 text-on-surface-variant transition-[rotate,color] motion-200 ease-standard group-data-disabled/trigger:text-inherit group-data-[state=open]/trigger:text-tone',
    actions: 'flex shrink-0 items-center gap-1 pe-2',
    content: '',
    body: ['text-on-surface-variant', ...RICH_TEXT],
  },
  variants: {
    variant: {
      outlined: {},
      tonal: {},
      elevated: {},
      text: {},
    },
    separated: {
      true: { root: 'flex flex-col gap-2', item: 'rounded-[inherit]' },
      false: { item: 'border-outline-variant not-first:border-t first:rounded-t-[inherit] last:rounded-b-[inherit]' },
    },
    // `--mz-leads` is the number of icons before the title, so the panel's text lines up with it.
    size: {
      xs: {
        trigger: 'min-h-9 gap-1.5 px-2.5 py-1 [--mz-icon-size:0.875rem]',
        title: 'text-xs/4',
        description: 'text-[0.6875rem]/4',
        body: 'ps-[calc(0.625rem+var(--mz-leads)*1.25rem)] pe-2.5 pt-0.5 pb-2.5 text-xs/4',
      },
      sm: {
        trigger: 'min-h-11 gap-2 px-3 py-1.5 [--mz-icon-size:1rem]',
        title: 'text-xs/5',
        description: 'text-xs/4',
        body: 'ps-[calc(0.75rem+var(--mz-leads)*1.5rem)] pe-3 pt-0.5 pb-3 text-xs/5',
      },
      md: {
        trigger: 'min-h-11 gap-3 px-4 py-2.5 [--mz-icon-size:1.25rem]',
        title: 'text-sm/5',
        description: 'text-sm/5',
        body: 'ps-[calc(1rem+var(--mz-leads)*2rem)] pe-4 pt-0.5 pb-4 text-sm/5',
      },
      lg: {
        trigger: 'min-h-14 gap-4 px-5 py-3 [--mz-icon-size:1.5rem]',
        title: 'text-base/6',
        description: 'text-sm/5',
        body: 'ps-[calc(1.25rem+var(--mz-leads)*2.5rem)] pe-5 pt-0.5 pb-5 text-sm/6',
      },
      xl: {
        trigger: 'min-h-16 gap-5 px-6 py-4 [--mz-icon-size:1.75rem]',
        title: 'text-lg/7',
        description: 'text-base/6',
        body: 'ps-[calc(1.5rem+var(--mz-leads)*3rem)] pe-6 pt-1 pb-6 text-base/7',
      },
    },
    turnIndicator: {
      true: { indicator: 'group-data-[state=open]/trigger:rotate-180' },
    },
    animated: {
      true: { content: 'data-[state=closed]:animate-collapse data-[state=open]:animate-expand' },
    },
  },
  // The container is the root when items are joined, and each item when they are separated.
  compoundVariants: [
    {
      variant: 'outlined',
      separated: false,
      class: { root: 'border border-outline-variant bg-surface' },
    },
    {
      variant: 'outlined',
      separated: true,
      class: { item: 'border border-outline-variant bg-surface' },
    },
    {
      variant: 'tonal',
      separated: false,
      class: { root: 'bg-tone-tint', item: 'border-tone/20' },
    },
    {
      variant: 'tonal',
      separated: true,
      class: { item: 'bg-tone-tint' },
    },
    {
      variant: 'elevated',
      separated: false,
      class: { root: 'border border-outline-variant bg-surface shadow-elevation-2' },
    },
    {
      variant: 'elevated',
      separated: true,
      class: { item: 'border border-outline-variant bg-surface shadow-elevation-2' },
    },
  ],
  defaultVariants: {
    variant: 'outlined',
    size: 'md',
    separated: false,
  },
})
