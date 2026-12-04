import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Checkbox and radio button. The native input is invisible and covers the
 * whole component, so every state below is the browser's own, before and after
 * hydration. `--mz-checked` and `--mz-mixed` carry it to the mark.
 */
export const choiceMaterial = tv({
  slots: {
    root: 'group/choice relative text-start text-on-surface data-disabled:text-on-surface/38',
    input: 'peer absolute top-0 left-0 z-1 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed',
    control: [
      'relative mt-[calc((1lh-var(--mz-choice-size))/2)] flex size-(--mz-choice-size) shrink-0 border-2 border-on-surface-variant text-on-surface',
      'transition-[background-color,border-color] motion-150 ease-standard',
      'peer-checked:border-tone peer-checked:text-tone peer-checked:[--mz-checked:1]',
      'group-data-invalid/choice:border-tone group-data-invalid/choice:text-tone',
      'peer-disabled:border-on-surface/38 peer-disabled:text-on-surface/38',
    ],
    // Out of flow, because the border would make it smaller than the control.
    mark: 'forced-colors:text-[CanvasText]! pointer-events-none absolute -inset-0.5 size-(--mz-choice-size)',
    ripple: '-inset-[calc((2.25rem-var(--mz-choice-size))/2+2px)]! rounded-full!',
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
          'rounded-[2px] shape-sharp:rounded-none',
          'peer-checked:bg-tone peer-data-indeterminate:border-tone peer-data-indeterminate:bg-tone peer-data-indeterminate:text-tone peer-data-indeterminate:[--mz-mixed:1]',
          'peer-disabled:peer-checked:border-transparent peer-disabled:peer-checked:bg-on-surface/38',
          'peer-disabled:peer-data-indeterminate:border-transparent peer-disabled:peer-data-indeterminate:bg-on-surface/38',
        ],
        mark: 'text-on-tone group-data-disabled/choice:text-surface',
      },
      radio: {
        control: 'rounded-full',
        mark: 'scale-(--mz-checked,0) transition-[scale] motion-200 ease-emphasized-decelerate',
      },
    },
    variant: {
      plain: {
        control: 'focus-ring peer-focus-visible:outline-(--mz-focus-ring-color)',
      },
      card: {
        root: [
          'rounded-md border border-outline-variant transition-[background-color,border-color,box-shadow] motion-150 ease-standard',
          'focus-ring has-[>input:focus-visible]:outline-(--mz-focus-ring-color)',
          'has-[>:checked]:border-tone has-[>:checked]:bg-tone-tint has-[>[data-indeterminate]]:border-tone has-[>[data-indeterminate]]:bg-tone-tint',
          'data-invalid:border-tone',
          'data-disabled:border-on-surface/12 data-disabled:bg-transparent',
        ],
      },
    },
    size: {
      sm: { root: 'gap-2 text-xs/5 [--mz-choice-size:1rem] [--mz-icon-size:1rem]', description: 'text-xs/4' },
      md: { root: 'gap-2.5 text-sm/5 [--mz-choice-size:1.125rem] [--mz-icon-size:1.25rem]', description: 'text-xs/4' },
      lg: { root: 'gap-3 text-base/6 [--mz-choice-size:1.25rem] [--mz-icon-size:1.5rem]', description: 'text-sm/5' },
    },
    controlPosition: {
      start: { root: 'inline-flex w-fit max-w-full align-middle' },
      end: { root: 'flex w-full', control: 'order-last' },
    },
    // Only the control: a larger target than the 18px box.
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

export const choiceGroupMaterial = tv({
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
