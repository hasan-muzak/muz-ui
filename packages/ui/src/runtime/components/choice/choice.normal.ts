import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Flat boxes with a thin line and a small shadow; the accent fills them.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const choiceNormal = tv({
  slots: {
    root: 'group/choice relative text-start text-on-surface data-disabled:text-on-surface-variant',
    input: 'peer absolute top-0 left-0 z-1 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed',
    control: [
      'relative mt-[calc((1lh-var(--mz-choice-size))/2)] flex size-(--mz-choice-size) shrink-0 border border-outline bg-surface text-on-surface shadow-elevation-1',
      'transition-[background-color,border-color] motion-150 ease-standard',
      'peer-enabled:peer-hover:border-tone',
      'peer-checked:border-tone peer-checked:bg-tone peer-checked:text-tone peer-checked:[--mz-checked:1]',
      'group-data-invalid/choice:border-tone',
      'peer-disabled:border-outline-variant peer-disabled:bg-surface-container-high peer-disabled:shadow-none',
    ],
    // Out of flow, because the border would make it smaller than the control.
    mark: 'forced-colors:text-[CanvasText]! pointer-events-none absolute -inset-px size-(--mz-choice-size)',
    ripple: '-inset-[calc((2.25rem-var(--mz-choice-size))/2+1px)]! rounded-full!',
    icon: 'mt-[calc((1lh-var(--mz-icon-size))/2)] shrink-0 text-on-surface-variant transition-colors motion-150 peer-checked:text-tone group-data-disabled/choice:text-inherit',
    text: 'min-w-0 grow wrap-break-word',
    // Links have to be above the input to be clickable.
    label: '[&_a]:relative [&_a]:z-2 [&_a]:text-tone [&_a]:underline [&_a]:underline-offset-2',
    sublabel: 'text-on-surface-variant group-data-disabled/choice:text-inherit',
    // Centred on the capitals, without making the line taller.
    badge: 'relative -top-px -my-1 ms-0.5',
    description: ['text-on-surface-variant group-data-disabled/choice:text-inherit', '[&_a]:relative [&_a]:z-2', ...RICH_TEXT],
    error: 'mt-1 flex items-start gap-1 text-xs/4 text-error [--mz-icon-size:1rem]',
    actions: 'relative z-2 mt-1.5 flex w-fit flex-wrap items-center gap-x-3 gap-y-1 text-xs/4 font-medium [&_a]:text-tone [&_a]:underline-offset-2 [&_a]:hover:underline',
  },
  variants: {
    type: {
      checkbox: {
        control: [
          'rounded-sm',
          'peer-data-indeterminate:border-tone peer-data-indeterminate:bg-tone peer-data-indeterminate:text-tone peer-data-indeterminate:[--mz-mixed:1]',
          'peer-disabled:peer-data-indeterminate:border-outline-variant peer-disabled:peer-data-indeterminate:bg-surface-container-high',
        ],
        mark: 'text-on-tone group-data-disabled/choice:text-on-surface-variant',
      },
      radio: {
        control: 'rounded-full',
        mark: 'text-on-tone group-data-disabled/choice:text-on-surface-variant scale-(--mz-checked,0) transition-[scale] motion-200 ease-emphasized-decelerate',
      },
    },
    variant: {
      plain: {
        control: 'focus-ring peer-focus-visible:outline-(--mz-focus-ring-color)',
      },
      card: {
        root: [
          'rounded-lg border border-outline-variant bg-surface transition-[background-color,border-color,box-shadow] motion-150 ease-standard',
          'focus-ring has-[>input:focus-visible]:outline-(--mz-focus-ring-color)',
          'has-[>:checked]:border-tone has-[>:checked]:bg-tone-tint has-[>[data-indeterminate]]:border-tone has-[>[data-indeterminate]]:bg-tone-tint',
          'data-invalid:border-tone',
          'has-[>input:enabled:hover]:border-outline has-[>input:enabled:hover:checked]:border-tone',
          'data-disabled:border-outline-variant data-disabled:bg-surface-container-low',
        ],
      },
    },
    size: {
      sm: { root: 'gap-2 text-xs/5 [--mz-choice-size:0.875rem] [--mz-icon-size:1rem]', description: 'text-xs/4' },
      md: { root: 'gap-2.5 text-sm/5 [--mz-choice-size:1rem] [--mz-icon-size:1.25rem]', description: 'text-xs/4' },
      lg: { root: 'gap-3 text-base/6 [--mz-choice-size:1.125rem] [--mz-icon-size:1.5rem]', description: 'text-sm/5' },
    },
    controlPosition: {
      start: { root: 'inline-flex w-fit max-w-full align-middle' },
      end: { root: 'flex w-full', control: 'order-last' },
    },
    // Only the control: a larger target than the box.
    bare: {
      true: { input: '-top-2 -left-2 size-[calc(100%+1rem)]' },
    },
  },
  compoundVariants: [
    {
      variant: 'card',
      size: 'sm',
      class: { root: 'px-3 py-2.5' },
    },
    {
      variant: 'card',
      size: 'md',
      class: { root: 'p-4' },
    },
    {
      variant: 'card',
      size: 'lg',
      class: { root: 'p-5' },
    },
    {
      variant: 'card',
      class: { root: 'flex w-full' },
    },
  ],
  defaultVariants: {
    variant: 'plain',
    size: 'md',
    controlPosition: 'start',
  },
})

export const choiceGroupNormal = tv({
  slots: {
    root: 'flex min-w-0 flex-col text-start text-on-surface',
    label: 'font-medium',
    description: 'text-on-surface-variant',
    items: '',
    error: 'flex items-start gap-1 text-xs/4 text-error [--mz-icon-size:1rem]',
  },
  variants: {
    layout: {
      vertical: { items: 'flex flex-col' },
      horizontal: { items: 'flex flex-wrap' },
      1: { items: 'grid grid-cols-1' },
      2: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2' },
      3: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-3' },
      4: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-4' },
    },
    variant: {
      plain: { items: 'gap-x-6' },
      card: { items: 'gap-3' },
    },
    size: {
      sm: { root: 'gap-2 text-xs/5', description: 'text-xs/4' },
      md: { root: 'gap-3 text-sm/5', description: 'text-xs/4' },
      lg: { root: 'gap-3 text-base/6', description: 'text-sm/5' },
    },
  },
  compoundVariants: [
    {
      variant: 'plain',
      size: 'sm',
      class: { items: 'gap-y-2' },
    },
    {
      variant: 'plain',
      size: ['md', 'lg'],
      class: { items: 'gap-y-3' },
    },
  ],
  defaultVariants: {
    layout: 'vertical',
    variant: 'plain',
    size: 'md',
  },
})
