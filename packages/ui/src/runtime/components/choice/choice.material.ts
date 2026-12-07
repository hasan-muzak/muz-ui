import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Checkbox, radio button and switch. The native input is invisible and covers the
 * whole component, so every state below is the browser's own, before and after
 * hydration. `--mz-checked` and `--mz-mixed` carry it to the mark.
 */
export const choiceMaterial = tv({
  slots: {
    root: 'group/choice relative text-start text-on-surface data-disabled:text-on-surface/38',
    input: 'peer absolute top-0 left-0 z-1 m-0 size-full cursor-pointer appearance-none opacity-0 aria-disabled:cursor-progress disabled:cursor-not-allowed',
    control: [
      'relative mt-[calc((1lh-var(--mz-choice-size))/2)] flex shrink-0 border-2 border-on-surface-variant text-on-surface',
      'transition-[background-color,border-color] motion-150 ease-standard',
      'peer-checked:border-tone peer-checked:text-tone peer-checked:[--mz-checked:1]',
      'group-data-invalid/choice:border-tone group-data-invalid/choice:text-tone',
      'peer-disabled:border-on-surface/38 peer-disabled:text-on-surface/38',
    ],
    // Out of flow, because the border would make it smaller than the control.
    mark: 'forced-colors:text-[CanvasText]! pointer-events-none absolute -inset-0.5 size-(--mz-choice-size)',
    // In place of the control, and as large. It grows in as the control fades.
    spinner: 'absolute -inset-0.5 size-(--mz-choice-size) text-tone transition-[opacity,scale] motion-200 ease-standard [--mz-icon-size:var(--mz-choice-size)] starting:scale-50 starting:opacity-0',
    // The same distance around every size, and less than the gap before the text.
    ripple: '-inset-[calc(0.4375rem+2px)]! rounded-full!',
    // As wide as the way the thumb travels, with the thumb right after it. Moving it by its own width
    // moves the thumb from end to end in a track of any width, with a transform, so without layout.
    rail: [
      'absolute -inset-y-0.5 -start-0.5 end-[calc(var(--mz-choice-size)-2px)] rounded-[inherit]',
      'translate-x-[calc((var(--mz-checked,0)-1)*100%)] transition-[translate] motion-150 ease-standard rtl:translate-x-[calc((1-var(--mz-checked,0))*100%)]',
    ],
    socket: 'absolute inset-y-0 start-full flex w-(--mz-choice-size) items-center justify-center rounded-[inherit]',
    thumb: [
      'relative grid place-items-center rounded-[inherit] transition-colors motion-75 ease-linear',
      // Forced colours put a box behind text, which would cover the icon.
      'forced-colors:bg-[CanvasText]! forced-colors:text-[Canvas]! forced-colors:forced-color-adjust-none',
    ],
    // Both texts share one cell, so the track does not change its width.
    track: 'grid grow items-center text-[length:calc(var(--mz-choice-size)*0.5)] leading-none font-medium whitespace-nowrap *:col-start-1 *:row-start-1 *:transition-opacity *:motion-200',
    trackText: '',
    // The text of a checked switch, and of an unchecked one.
    checkedText: 'ps-[0.8em] pe-[2.2em] text-on-tone opacity-(--mz-checked,0) group-data-disabled/choice:text-inherit',
    uncheckedText: 'ps-[2.2em] pe-[0.8em] text-on-surface opacity-[calc(1-var(--mz-checked,0))] group-data-disabled/choice:text-inherit',
    // The icons in the thumb, one for each state.
    checkedIcon: 'col-start-1 row-start-1 opacity-(--mz-checked,0) transition-opacity motion-150',
    uncheckedIcon: 'col-start-1 row-start-1 opacity-[calc(1-var(--mz-checked,0))] transition-opacity motion-150',
    // The ripple of a card, all over it.
    cardRipple: 'pointer-events-none absolute inset-0 rounded-[inherit]',
    // The strokes of the check mark and of the dash.
    check: 'opacity-(--mz-checked,0) transition-[stroke-dashoffset,opacity] motion-150 ease-standard [stroke-dasharray:1] [stroke-dashoffset:calc(1-var(--mz-checked,0))]',
    dash: 'opacity-(--mz-mixed,0) transition-[stroke-dashoffset,opacity] motion-150 ease-standard [stroke-dasharray:1] [stroke-dashoffset:calc(1-var(--mz-mixed,0))]',
    required: 'text-error',
    icon: 'mt-[calc((1lh-var(--mz-icon-size))/2)] shrink-0 text-on-surface-variant transition-colors motion-150 peer-checked:text-tone peer-disabled:text-inherit',
    text: 'min-w-0 grow wrap-break-word',
    // Links have to be above the input to be clickable.
    label: '[&_a]:relative [&_a]:z-2 [&_a]:text-tone [&_a]:underline [&_a]:underline-offset-2',
    sublabel: 'text-on-surface-variant group-data-disabled/choice:text-inherit',
    // Centred on the capitals, without making the line taller.
    badge: 'relative -top-px -my-1 ms-0.5',
    description: ['text-on-surface-variant group-data-disabled/choice:text-inherit', '[&_a]:relative [&_a]:z-2', ...RICH_TEXT],
    error: 'mt-1 flex items-start gap-1 text-sm/5 text-error [--mz-icon-size:1rem]',
    errorIcon: '',
    errorText: '',
    actions: 'relative z-2 mt-1.5 flex w-fit flex-wrap items-center gap-x-3 gap-y-1 text-sm/5 font-medium [&_a]:text-tone [&_a]:underline-offset-2 [&_a]:hover:underline',
  },
  variants: {
    // `--mz-choice-size` is set here and nowhere else in the recipe: two of them would be merged into one.
    type: {
      checkbox: {
        root: '[--mz-choice-size:var(--mz-box-size)]',
        // The box makes room for the spinner.
        control: [
          'peer-data-loading:border-transparent! peer-data-loading:bg-transparent! peer-data-loading:shadow-none!',
          'size-(--mz-choice-size) rounded-[2px] shape-sharp:rounded-none',
          'peer-checked:bg-tone peer-data-indeterminate:border-tone peer-data-indeterminate:bg-tone peer-data-indeterminate:text-tone peer-data-indeterminate:[--mz-mixed:1]',
          'peer-disabled:peer-checked:border-transparent peer-disabled:peer-checked:bg-on-surface/38',
          'peer-disabled:peer-data-indeterminate:border-transparent peer-disabled:peer-data-indeterminate:bg-on-surface/38',
        ],
        mark: 'transition-[opacity,scale] motion-150 group-data-loading/choice:scale-50 group-data-loading/choice:opacity-0 text-on-tone group-data-disabled/choice:text-surface',
      },
      radio: {
        root: '[--mz-choice-size:var(--mz-box-size)]',
        // The spinner takes the place of the ring; the dot stays.
        control: 'peer-data-loading:border-transparent! peer-data-loading:bg-transparent! peer-data-loading:shadow-none! size-(--mz-choice-size) rounded-full',
        mark: 'scale-(--mz-checked,0) transition-[scale,color] motion-200 ease-emphasized-decelerate group-data-loading/choice:scale-[calc(var(--mz-checked,0)*0.8)] group-data-loading/choice:text-tone',
      },
      switch: {
        root: '[--mz-choice-size:var(--mz-track-size)]',
        control: 'h-(--mz-choice-size) min-w-[calc(var(--mz-choice-size)*1.625)] rounded-pill',
      },
    },
    // Only a switch has one.
    track: {
      inset: {
        control: [
          'border-outline bg-surface-container-highest',
          // The thumb and the track swap light and dark, so quickly that they are never the same.
          'motion-75 ease-linear peer-checked:bg-tone peer-[:hover:checked:not([data-disabled])]:bg-tone/90 peer-checked:border-transparent',
          'peer-disabled:border-on-surface/12 peer-disabled:bg-surface-container-highest/12 peer-disabled:peer-checked:border-transparent peer-disabled:peer-checked:bg-on-surface/12',
        ],
        thumb: [
          '[--mz-icon-size:calc((var(--mz-choice-size)-0.5rem)*0.75)]',
          'size-[calc(var(--mz-choice-size)-0.5rem)] bg-outline text-surface-container-highest',
          'group-has-[>input:hover:not(:checked,[data-disabled])]/choice:bg-on-surface-variant',
          'group-has-[>:checked]/choice:bg-on-tone group-has-[>:checked]/choice:text-tone group-data-invalid/choice:bg-tone group-data-invalid/choice:group-has-[>:checked]/choice:bg-on-tone',
          'group-data-disabled/choice:bg-on-surface/38 group-data-disabled/choice:group-has-[>:checked]/choice:bg-surface group-data-disabled/choice:group-has-[>:checked]/choice:text-on-surface/38',
        ],
      },
      // The track is drawn on the control, which stays as large as the thumb's way. In forced colours
      // the transparent border shows, so it looks like `inset` there.
      thin: {
        control: [
          'border-transparent bg-transparent shadow-none peer-checked:border-transparent peer-checked:bg-transparent group-data-invalid/choice:border-transparent',
          'before:absolute before:inset-x-px before:inset-y-[calc(round(var(--mz-choice-size)*0.22,1px)-2px)] before:rounded-[inherit] before:bg-outline/40 before:transition-colors before:motion-150',
          'peer-checked:before:bg-tone/50 group-data-invalid/choice:before:bg-tone/50',
          'peer-[:hover:not([data-disabled])]:before:bg-outline/60 peer-[:hover:checked:not([data-disabled])]:before:bg-tone/65',
          // Faded as a whole, or the track would show through the thumb.
          'peer-disabled:border-transparent peer-disabled:bg-transparent peer-disabled:opacity-38 peer-disabled:before:bg-on-surface/40 peer-disabled:peer-checked:before:bg-on-surface/40',
        ],
        // The socket has no border to step over.
        ripple: '-inset-[0.4375rem]!',
        thumb: [
          'size-[calc(var(--mz-choice-size)-4px)] bg-outline text-surface shadow-elevation-1 forced-colors:size-[calc(var(--mz-choice-size)-0.5rem)]',
          '[--mz-icon-size:calc((var(--mz-choice-size)-4px)*0.7)]',
          'group-has-[>:checked]/choice:bg-tone group-has-[>:checked]/choice:text-on-tone group-data-invalid/choice:bg-tone group-data-invalid/choice:text-on-tone',
          'group-data-disabled/choice:bg-on-surface group-data-disabled/choice:text-surface group-data-disabled/choice:shadow-none',
        ],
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
      xs: { root: 'gap-2 text-xs/4 [--mz-icon-size:0.875rem]', description: 'text-[0.6875rem]/4' },
      sm: { root: 'gap-3 text-xs/5 [--mz-icon-size:1rem]', description: 'text-xs/4' },
      md: { root: 'gap-3.5 text-sm/5 [--mz-icon-size:1.25rem]', description: 'text-sm/5' },
      lg: { root: 'gap-4 text-base/6 [--mz-icon-size:1.5rem]', description: 'text-sm/5' },
      xl: { root: 'gap-5 text-lg/7 [--mz-icon-size:1.75rem]', description: 'text-base/6' },
    },
    // A switch is taller than a box of the same size.
    controlSize: {
      xs: { root: '[--mz-box-size:0.875rem] [--mz-track-size:1.125rem]' },
      sm: { root: '[--mz-box-size:1rem] [--mz-track-size:1.25rem]' },
      md: { root: '[--mz-box-size:1.125rem] [--mz-track-size:1.5rem]' },
      lg: { root: '[--mz-box-size:1.25rem] [--mz-track-size:1.75rem]' },
      xl: { root: '[--mz-box-size:1.5rem] [--mz-track-size:2rem]' },
    },
    controlPosition: {
      start: { root: 'inline-flex w-fit max-w-full align-middle' },
      end: { root: 'flex w-full', control: 'order-last' },
    },
    // Without a description the label is ordinary text, and not a title.
    lone: {
      true: {},
    },
    // Only the control: a larger target than the 18px box.
    bare: {
      // Nothing to line up with: the box is the middle of what it is in.
      true: { control: 'mt-0', input: '-top-2 -left-2 size-[calc(100%+1rem)]' },
    },
  },
  compoundVariants: [
    {
      lone: true,
      size: 'md',
      class: { root: 'text-sm/5' },
    },
    {
      lone: true,
      size: 'lg',
      class: { root: 'text-sm/6' },
    },
    {
      lone: true,
      size: 'xl',
      class: { root: 'text-base/7' },
    },
    {
      variant: 'card',
      size: 'xs',
      class: { root: 'px-2.5 py-2' },
    },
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
      size: 'xl',
      class: { root: 'p-6' },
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
    // The label and description above the choices.
    header: '',
    label: 'font-medium',
    description: 'text-on-surface-variant',
    items: '',
    error: 'flex items-start gap-1 text-sm/5 text-error [--mz-icon-size:1rem]',
    errorIcon: '',
    errorText: '',
    required: 'text-error',
  },
  variants: {
    layout: {
      vertical: { items: 'flex flex-col' },
      horizontal: { items: 'flex flex-wrap' },
      wrap: { items: 'flex flex-wrap' },
      // One row that scrolls. The padding leaves room for focus rings, which would be cut off.
      scroll: { root: 'w-full', items: 'relative -m-1.5 flex overflow-x-auto overscroll-x-contain scroll-px-8 p-1.5 scrollbar-none' },
      1: { items: 'grid grid-cols-1' },
      2: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2' },
      3: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-3' },
      4: { root: '@container w-full', items: 'grid grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-4' },
    },
    variant: {
      plain: { items: 'gap-x-6' },
      card: { items: 'gap-3' },
      chip: { items: 'gap-2' },
    },
    size: {
      xs: { root: 'gap-1.5 text-xs/4', description: 'text-[0.6875rem]/4' },
      sm: { root: 'gap-2 text-xs/5', description: 'text-xs/4' },
      md: { root: 'gap-3 text-sm/5', description: 'text-sm/5' },
      lg: { root: 'gap-3 text-base/6', description: 'text-sm/5' },
      xl: { root: 'gap-4 text-lg/7', description: 'text-base/6' },
    },
  },
  compoundVariants: [
    {
      variant: 'plain',
      size: ['xs', 'sm'],
      class: { items: 'gap-y-2' },
    },
    {
      variant: 'plain',
      size: ['md', 'lg'],
      class: { items: 'gap-y-3' },
    },
    {
      variant: 'plain',
      size: 'xl',
      class: { items: 'gap-y-4' },
    },
  ],
  defaultVariants: {
    layout: 'vertical',
    variant: 'plain',
    size: 'md',
  },
})
