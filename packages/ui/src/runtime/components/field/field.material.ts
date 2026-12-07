import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * Material 3 text field: `outlined` with a gap in the line for the label, `filled` with
 * a line below, 4px corners and a floating label. Their 56px is for 16px text; here
 * a field is as tall as a button of the same size.
 *
 * The lines are quieter than in the spec until the pointer or focus is there, so that
 * a page of fields is not a page of boxes.
 *
 * Everything is measured from the first line, so one line and many are the same.
 * `--mz-field-h` is the height with one line and `--mz-field-row` what is in it.
 * `--mz-rest` is 1 while the label is where the text will be.
 */
export const fieldMaterial = tv({
  slots: {
    root: 'group/field flex w-full min-w-0 text-start text-on-surface',
    label: 'font-medium text-on-surface-variant select-none group-data-disabled/field:text-on-surface/38 group-data-invalid/field:text-tone',
    main: 'min-w-0 grow',
    container: [
      'group/box relative isolate flex cursor-text items-start gap-2 px-(--mz-field-x) py-[calc((var(--mz-field-h)-var(--mz-field-row))/2)] transition-[background-color] motion-150',
      'group-data-disabled/field:cursor-not-allowed',
      // iOS zooms in on a field with smaller text.
      'text-(length:--mz-field-text) leading-(--mz-field-line) supports-[-webkit-touch-callout:none]:[--mz-field-line:1.5rem] supports-[-webkit-touch-callout:none]:[--mz-field-text:1rem]',
      '[--mz-field-row:calc(var(--mz-field-line)+var(--mz-field-top,0px))]',
    ],
    outline: 'pointer-events-none absolute inset-0 m-0 min-w-0 rounded-[inherit] transition-[border-color] motion-150 ease-standard',
    notch: [
      'invisible block h-2.5 w-auto overflow-hidden p-0 text-(length:--mz-field-small) leading-none font-medium whitespace-nowrap',
      'max-w-[calc((1-var(--mz-rest,0))*100%)] transition-[max-width] motion-150 ease-standard',
    ],
    // The label's text in the gap of the line, which only makes the gap.
    notchLabel: 'px-1',
    leading: 'relative flex h-(--mz-field-row) shrink-0 items-center text-on-surface-variant group-data-disabled/field:text-on-surface/38',
    leadingIcon: '',
    // Prefix, control and suffix.
    content: 'flex min-w-0 grow items-start gap-2',
    prefix: 'relative mt-(--mz-field-top,0px) -me-1.5 shrink-0 text-on-surface-variant opacity-[calc(1-var(--mz-rest,0))] group-has-[[data-mz-input]:focus]/box:transition-opacity group-has-[[data-mz-input]:focus]/box:motion-150 group-has-[[data-mz-input]:focus]/box:delay-[calc(75ms*var(--mz-motion-scale))] group-data-disabled/field:text-on-surface/38',
    input: [
      'peer relative mt-(--mz-field-top,0px) block min-w-0 grow appearance-none border-0 bg-transparent p-0 text-inherit caret-tone outline-none',
      'text-on-surface placeholder:text-muted placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-on-surface/38 disabled:opacity-100 disabled:placeholder:text-on-surface/38',
      '[&::-ms-clear]:hidden [&::-ms-reveal]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden',
      // The browser's colours for what it filled in cannot be changed, only be kept from ever arriving.
      'autofill:[-webkit-text-fill-color:var(--mz-color-on-surface)] autofill:[transition:background-color_0s_99999s]',
    ],
    // What a button shows in place of a value.
    placeholder: 'text-muted group-data-disabled/field:text-on-surface/38',
    // Not as tall as tags are, to stay clear of a label on the line.
    tag: 'z-1 h-[calc(var(--mz-field-line)+var(--mz-field-tag)*2)] max-w-full min-w-0 shrink',
    suffix: 'relative mt-(--mz-field-top,0px) -ms-1.5 shrink-0 text-on-surface-variant opacity-[calc(1-var(--mz-rest,0))] group-has-[[data-mz-input]:focus]/box:transition-opacity group-has-[[data-mz-input]:focus]/box:motion-150 group-has-[[data-mz-input]:focus]/box:delay-[calc(75ms*var(--mz-motion-scale))] group-data-disabled/field:text-on-surface/38',
    trailing: 'relative flex h-(--mz-field-row) shrink-0 items-center gap-1.5 text-on-surface-variant group-data-disabled/field:text-on-surface/38',
    trailingIcon: '',
    spinner: '',
    button: 'relative -mx-1 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill focus-ring select-none [--mz-focus-ring-offset:0px] hover:text-on-surface',
    // Above the button's ripple.
    buttonIcon: 'relative',
    // As tall as the box with one line, and at its edge.
    steps: 'relative my-[calc((var(--mz-field-row)-var(--mz-field-h))/2)] flex h-(--mz-field-h) shrink-0 gap-px p-1 text-on-surface-variant [--mz-icon-size:1rem]',
    step: 'relative flex min-h-0 grow cursor-pointer touch-manipulation items-center justify-center overflow-hidden rounded-xs select-none [-webkit-touch-callout:none] hover:bg-row-hover hover:text-on-surface active:bg-row-pressed disabled:pointer-events-none disabled:text-on-surface/38',
    stepIcon: '',
    support: 'flex items-start gap-3 pt-1 text-sm/5',
    description: ['min-w-0 grow text-on-surface-variant group-data-disabled/field:text-on-surface/38', ...RICH_TEXT, '[&_a]:text-tone'],
    error: 'flex min-w-0 grow animate-fade-in items-start gap-1 text-tone [--mz-icon-size:1rem]',
    errorIcon: '',
    errorText: '',
    // The mark of a required field after a label above or beside it.
    required: 'text-error',
    counter: 'ms-auto shrink-0 text-on-surface-variant tabular-nums group-data-disabled/field:text-on-surface/38',
  },
  variants: {
    variant: {
      outlined: {
        container: 'rounded-xs',
        outline: [
          'border border-outline/50 group-hover/box:border-outline group-data-invalid/field:border-tone',
          'group-has-[[data-mz-input]:focus]/box:border-2 group-has-[[data-mz-input]:focus]/box:border-tone forced-colors:group-has-[[data-mz-input]:focus]/box:border-[Highlight]',
          'group-data-disabled/field:border-on-surface/12 forced-colors:group-data-disabled/field:border-[GrayText]',
        ],
      },
      filled: {
        // `text-muted` is for the page, and this is darker.
        input: 'placeholder:text-on-surface-variant',
        placeholder: 'text-on-surface-variant',
        container: 'rounded-t-xs bg-surface-container-highest group-not-data-disabled/field:hover:bg-[color-mix(in_srgb,var(--mz-color-on-surface)_8%,var(--mz-color-surface-container-highest))] group-data-disabled/field:bg-on-surface/4',
        outline: [
          'border-b border-outline/50 group-hover/box:border-outline group-data-invalid/field:border-tone',
          'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-tone after:opacity-0 after:transition-[scale,opacity] after:motion-200 after:ease-standard',
          'group-has-[[data-mz-input]:focus]/box:after:scale-x-100 group-has-[[data-mz-input]:focus]/box:after:opacity-100 forced-colors:after:bg-[Highlight]',
          'group-data-disabled/field:border-on-surface/38',
        ],
      },
      underlined: {
        outline: [
          'border-b border-outline/50 group-hover/box:border-outline group-data-invalid/field:border-tone',
          'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-tone after:opacity-0 after:transition-[scale,opacity] after:motion-200 after:ease-standard',
          'group-has-[[data-mz-input]:focus]/box:after:scale-x-100 group-has-[[data-mz-input]:focus]/box:after:opacity-100 forced-colors:after:bg-[Highlight]',
          'group-data-disabled/field:border-dashed group-data-disabled/field:border-on-surface/38',
        ],
      },
      text: {
        container: 'rounded-xs group-not-data-disabled/field:hover:bg-row-hover',
        outline: [
          'border border-transparent group-data-invalid/field:border-tone',
          'group-has-[[data-mz-input]:focus]/box:border-2 group-has-[[data-mz-input]:focus]/box:border-tone forced-colors:group-has-[[data-mz-input]:focus]/box:border-[Highlight]',
        ],
      },
    },
    // Lighter with focus, so that what is typed stands out.
    surface: {
      true: {
        container: 'bg-on-surface/5 group-not-data-disabled/field:hover:bg-on-surface/7 has-[[data-mz-input]:focus]:bg-on-surface/3 group-data-disabled/field:bg-on-surface/3',
        input: 'placeholder:text-on-surface-variant',
      },
    },
    size: {
      xs: { container: '[--mz-field-h:1.75rem] [--mz-field-line:1rem] [--mz-field-small:0.6875rem] [--mz-field-tag:0.0625rem] [--mz-field-text:0.75rem] [--mz-field-x:0.625rem] [--mz-icon-size:0.875rem]', button: 'size-5' },
      sm: { container: '[--mz-field-h:2.25rem] [--mz-field-line:1.25rem] [--mz-field-small:0.6875rem] [--mz-field-tag:0.125rem] [--mz-field-text:0.875rem] [--mz-field-x:0.75rem] [--mz-icon-size:1rem]', button: 'size-6' },
      md: { container: '[--mz-field-h:2.625rem] [--mz-field-line:1.25rem] [--mz-field-small:0.6875rem] [--mz-field-tag:0.125rem] [--mz-field-text:0.875rem] [--mz-field-x:0.75rem] [--mz-icon-size:1.125rem]', button: 'size-7' },
      lg: { container: '[--mz-field-h:3rem] [--mz-field-line:1.25rem] [--mz-field-small:0.75rem] [--mz-field-tag:0.25rem] [--mz-field-text:0.875rem] [--mz-field-x:0.875rem] [--mz-icon-size:1.25rem]', button: 'size-8' },
      xl: { container: '[--mz-field-h:3.5rem] [--mz-field-line:1.5rem] [--mz-field-small:0.75rem] [--mz-field-tag:0.375rem] [--mz-field-text:1rem] [--mz-field-x:1rem] [--mz-icon-size:1.5rem]', button: 'size-9' },
    },
    placement: {
      floating: {
        // Centred on the first line. `--mz-field-up` is the way from there.
        label: [
          'pointer-events-none absolute truncate',
          'translate-y-[calc(-50%-(1-var(--mz-rest,0))*var(--mz-field-up))]',
          'text-(length:--mz-field-small) transition-[translate,font-size,color] motion-150 ease-standard',
          'group-has-[[data-mz-input]:focus]/box:text-tone',
        ],
      },
      top: { root: 'flex-col gap-1.5', label: 'text-sm/5' },
      start: { root: 'gap-4', label: 'w-32 shrink-0 text-sm/5' },
    },
    rests: {
      true: {
        container: 'has-[[data-mz-input]:is(:placeholder-shown,[data-empty]):not(:focus,:autofill)]:[--mz-rest:1]',
        label: 'group-has-[[data-mz-input]:is(:placeholder-shown,[data-empty]):not(:focus,:autofill)]/box:text-(length:--mz-field-text) group-has-[[data-mz-input]:is(:placeholder-shown,[data-empty]):not(:focus,:autofill)]/box:font-normal',
        // Comes once the label has left, and is gone at once when the label comes back. So do prefix and suffix.
        placeholder: 'opacity-0 group-has-[[data-mz-input]:focus]/box:opacity-100 group-has-[[data-mz-input]:focus]/box:transition-opacity group-has-[[data-mz-input]:focus]/box:motion-150 group-has-[[data-mz-input]:focus]/box:delay-[calc(75ms*var(--mz-motion-scale))]',
        input: 'not-focus:placeholder:opacity-0 focus:placeholder:transition-opacity focus:placeholder:motion-150 focus:placeholder:delay-[calc(75ms*var(--mz-motion-scale))]',
      },
    },
    icon: {
      true: { container: '[--mz-field-lead:calc(var(--mz-icon-size)+0.5rem)]' },
    },
    controls: {
      stacked: { steps: '-me-(--mz-field-x) w-7 flex-col', input: 'tabular-nums' },
      split: { steps: 'w-(--mz-field-h) not-last:-ms-(--mz-field-x) last:-me-(--mz-field-x)', input: 'text-center tabular-nums' },
      none: { input: 'tabular-nums' },
    },
    kind: {
      button: {
        container: 'cursor-pointer',
        input: 'min-h-(--mz-field-line) cursor-pointer truncate text-start select-none',
        // Words, and not a currency.
        prefix: '-me-1',
      },
    },
    // `--mz-field-tag` is how much taller than the text they are, on each side.
    tags: {
      true: {
        content: 'mt-[calc(var(--mz-field-top,0px)-var(--mz-field-tag))] -mb-(--mz-field-tag) flex-wrap items-center gap-1',
        // No line of its own until someone types there.
        input: 'mt-0 min-w-12 flex-1 not-focus:min-w-0',
        prefix: 'mt-0 me-0',
        suffix: 'mt-0 ms-0',
      },
    },
    multiline: {
      true: {},
    },
    pill: {
      true: { container: '[--mz-field-x:calc(var(--mz-field-h)/2)]' },
    },
  },
  compoundVariants: [
    // Onto the line
    {
      placement: 'floating',
      variant: ['outlined', 'text'],
      class: {
        container: '[--mz-field-up:calc(var(--mz-field-h)/2)]',
        outline: '-top-1.25 px-[calc(var(--mz-field-x)-0.25rem-1px)]',
        // From the edge of the box, so it goes over the icon.
        label: [
          'start-(--mz-field-x) top-[calc(var(--mz-field-h)/2)] max-w-[calc(100%-var(--mz-field-x)*2-var(--mz-rest,0)*var(--mz-field-lead,0px))]',
          'translate-x-[calc(var(--mz-rest,0)*var(--mz-field-lead,0px))] rtl:translate-x-[calc(var(--mz-rest,0)*var(--mz-field-lead,0px)*-1)]',
        ],
      },
    },
    // Above the text, in a taller box
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      class: {
        container: '[--mz-field-top:0.875rem] [--mz-field-up:0.5rem]',
        // From where the text is, after whatever is in front of it.
        content: 'relative',
        label: 'start-0 top-[calc(var(--mz-field-row)/2)] max-w-full',
      },
    },
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      size: 'xs',
      class: { container: '[--mz-field-h:2.5rem]' },
    },
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      size: 'sm',
      class: { container: '[--mz-field-h:2.75rem]' },
    },
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      size: 'md',
      class: { container: '[--mz-field-h:3rem]' },
    },
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      size: 'lg',
      class: { container: '[--mz-field-h:3.5rem] [--mz-field-top:1rem] [--mz-field-up:0.625rem]' },
    },
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      size: 'xl',
      class: { container: '[--mz-field-h:4rem] [--mz-field-top:1.125rem] [--mz-field-up:0.75rem]' },
    },
    // Lower than text would be, to stay clear of the label. The box is a little taller for it.
    {
      placement: 'floating',
      variant: ['filled', 'underlined'],
      tags: true,
      class: {
        content: 'mt-(--mz-field-top) mb-0',
        label: 'top-[calc(var(--mz-field-row)/2-var(--mz-field-top))]',
      },
    },
    // There is nothing to type, so it is below the tags and takes no room of its own.
    {
      kind: 'button',
      tags: true,
      class: { input: 'absolute inset-0 min-h-0', content: 'min-h-[calc(var(--mz-field-line)+var(--mz-field-tag)*2)]' },
    },
    // Nothing to keep a distance from
    {
      variant: 'underlined',
      surface: false,
      class: { container: '[--mz-field-x:0px]' },
    },
    // Beside the first line
    {
      placement: 'start',
      size: 'sm',
      class: { label: 'pt-1.5' },
    },
    {
      placement: 'start',
      size: 'md',
      class: { label: 'pt-2.5' },
    },
    {
      placement: 'start',
      size: 'lg',
      class: { label: 'pt-2.5 text-sm/5' },
    },
    {
      placement: 'top',
      size: 'lg',
      class: { label: 'text-sm/5' },
    },
  ],
  defaultVariants: {
    variant: 'outlined',
    size: 'md',
  },
})
