import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const sliderNormal = tv({
  slots: {
    root: 'group/field flex min-w-0 flex-col text-sm/5 text-on-surface',
    header: 'flex min-w-0 items-baseline justify-between gap-3',
    label: 'min-w-0 truncate font-medium select-none group-data-disabled/field:text-on-surface/38 group-data-invalid/field:text-error',
    value: 'ms-auto shrink-0 text-on-surface-variant tabular-nums group-data-disabled/field:text-on-surface/38',
    row: 'flex min-w-0 items-center gap-2',
    icon: 'shrink-0 [--mz-icon-size:1.25rem] text-on-surface-variant group-data-disabled/field:text-on-surface/38',
    /** As tall as the thumb. Presses anywhere in it move the nearest one. */
    control: 'group/slider relative flex min-w-0 grow cursor-pointer select-none data-disabled:cursor-not-allowed data-readonly:cursor-default',
    /** From the middle of the first place of a thumb to that of the last. */
    rail: 'relative',
    track: 'absolute bg-tone/20 data-filled:bg-tone group-data-disabled/field:bg-on-surface/12 group-data-disabled/field:data-filled:bg-on-surface/38 forced-colors:border forced-colors:data-filled:bg-[Highlight]',
    thumb: [
      'absolute z-1 flex items-center justify-center focus-ring has-[input:focus-visible]:outline-(--mz-focus-ring-color)',
      'before:absolute before:-inset-[calc(var(--mz-thumb-size)/2)] before:rounded-pill before:bg-tone before:opacity-0 before:transition-opacity before:motion-150 not-data-disabled:group-hover/slider:before:opacity-10 data-dragging:before:opacity-15!',
      'group-data-disabled/field:shadow-none forced-colors:bg-[Highlight] forced-colors:group-data-disabled/field:bg-[GrayText]',
    ],
    /** Nobody sees it. It has the keyboard, the form and the screen reader. */
    input: 'pointer-events-none absolute inset-0 m-0 size-full appearance-none opacity-0',
    bubble: [
      'pointer-events-none absolute flex scale-0 items-center justify-center rounded-sm bg-inverse-surface px-2 py-1 text-sm/5 font-medium whitespace-nowrap text-inverse-on-surface tabular-nums opacity-0',
      'transition-[scale,opacity] motion-150 ease-standard data-shown:scale-100 data-shown:opacity-100 forced-colors:border',
    ],
    mark: 'pointer-events-none absolute rounded-pill bg-on-surface-variant/60 data-filled:bg-on-tone/80 group-data-disabled/field:bg-on-surface/38 group-data-disabled/field:data-filled:bg-surface forced-colors:bg-[CanvasText]',
    markLabel: 'absolute text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant data-filled:text-on-surface group-data-disabled/field:text-on-surface/38',
    support: 'pt-1 empty:hidden',
    description: ['text-on-surface-variant group-data-disabled/field:text-on-surface/38', ...RICH_TEXT, '[&_a]:text-tone'],
    error: 'flex min-w-0 animate-fade-in items-start gap-1 text-error [--mz-icon-size:1rem]',
    errorIcon: '',
    errorText: '',
  },
  variants: {
    variant: {
      line: {
        track: 'rounded-pill',
        mark: 'size-0.5',
        thumb: 'rounded-pill border-2 border-tone bg-surface shadow-elevation-1 group-data-disabled/field:border-outline-variant',
      },
      bar: {
        control: '[--mz-gap:calc(var(--mz-thumb)/2+0.25rem)] [--mz-mark-inset:calc(var(--mz-track)/2-var(--mz-thumb)/2)]',
        mark: 'size-1',
        // Round at the ends of the line and nearly square at a thumb.
        track: 'rounded-xs data-first:rounded-s-[calc(var(--mz-track)/2.5)] data-last:rounded-e-[calc(var(--mz-track)/2.5)] shape-sharp:rounded-none!',
        thumb: 'rounded-pill bg-tone before:hidden group-data-disabled/field:bg-on-surface/38',
      },
    },
    /** Some marks have a name. */
    marked: {
      true: {},
    },
    orientation: {
      horizontal: {
        root: 'w-full gap-1',
        control: 'touch-pan-y items-center px-[calc(var(--mz-thumb)/2)]',
        rail: 'h-(--mz-thumb-size) w-full',
        track: 'top-1/2 h-(--mz-track) -translate-y-1/2',
        thumb: 'top-1/2 h-(--mz-thumb-size) w-(--mz-thumb) -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2',
        mark: 'top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2',
        markLabel: 'top-full mt-1 -translate-x-1/2 rtl:translate-x-1/2',
      },
      vertical: {
        root: 'h-48 w-fit items-center gap-2',
        row: 'min-h-0 grow flex-col-reverse',
        control: 'min-h-0 touch-pan-x flex-col py-[calc(var(--mz-thumb)/2)]',
        rail: 'w-(--mz-thumb-size) grow',
        track: 'left-1/2 w-(--mz-track) -translate-x-1/2',
        thumb: 'left-1/2 h-(--mz-thumb) w-(--mz-thumb-size) -translate-x-1/2 translate-y-1/2',
        mark: 'left-1/2 -translate-x-1/2 translate-y-1/2',
        markLabel: 'start-full ms-1 translate-y-1/2',
      },
    },
    placement: {
      top: { bubble: 'bottom-full mb-1.5 origin-bottom' },
      bottom: { bubble: 'top-full mt-1.5 origin-top' },
      side: { bubble: 'end-full me-1.5 origin-right rtl:origin-left' },
    },
    /** `--mz-thumb` is the room of the thumb along the line, `--mz-thumb-size` across it. */
    size: {
      xs: { root: 'text-[0.6875rem]/4', bubble: 'px-1.5 py-0.5 text-[0.6875rem]/4' },
      sm: { root: 'text-xs/4' },
      md: {},
      lg: { root: 'text-sm/5', support: 'text-xs/4' },
      xl: { root: 'text-base/6', support: 'text-sm/5', bubble: 'px-2.5 py-1 text-sm/5' },
    },
    /** It follows the pointer at once. Otherwise it slides. */
    dragging: {
      true: {},
      false: {
        thumb: 'transition-[inset-inline-start,bottom] motion-150 ease-standard',
        track: 'transition-[inset-inline-start,inset-inline-end,top,bottom] motion-150 ease-standard',
      },
    },
  },
  compoundVariants: [
    {
      variant: 'line',
      size: 'xs',
      class: { control: '[--mz-thumb-size:0.625rem] [--mz-thumb:var(--mz-thumb-size)] [--mz-track:0.125rem]' },
    },
    {
      variant: 'line',
      size: 'sm',
      class: { control: '[--mz-thumb-size:0.875rem] [--mz-thumb:var(--mz-thumb-size)] [--mz-track:0.1875rem]' },
    },
    {
      variant: 'line',
      size: 'md',
      class: { control: '[--mz-thumb-size:1.125rem] [--mz-thumb:var(--mz-thumb-size)] [--mz-track:0.25rem]' },
    },
    {
      variant: 'line',
      size: 'lg',
      class: { control: '[--mz-thumb-size:1.375rem] [--mz-thumb:var(--mz-thumb-size)] [--mz-track:0.375rem]' },
    },
    {
      variant: 'line',
      size: 'xl',
      class: { control: '[--mz-thumb-size:1.75rem] [--mz-thumb:var(--mz-thumb-size)] [--mz-track:0.5rem]' },
    },
    {
      variant: 'bar',
      size: 'xs',
      class: { control: '[--mz-thumb-size:1rem] [--mz-thumb:0.25rem] [--mz-track:0.375rem]' },
    },
    {
      variant: 'bar',
      size: 'sm',
      class: { control: '[--mz-thumb-size:1.5rem] [--mz-thumb:0.25rem] [--mz-track:0.625rem]' },
    },
    {
      variant: 'bar',
      size: 'md',
      class: { control: '[--mz-thumb-size:2rem] [--mz-thumb:0.25rem] [--mz-track:1rem]' },
    },
    {
      variant: 'bar',
      size: 'lg',
      class: { control: '[--mz-thumb-size:2.75rem] [--mz-thumb:0.25rem] [--mz-track:1.5rem]' },
    },
    {
      variant: 'bar',
      size: 'xl',
      class: { control: '[--mz-thumb-size:3.5rem] [--mz-thumb:0.25rem] [--mz-track:2rem]' },
    },
    {
      variant: 'bar',
      orientation: 'horizontal',
      class: { thumb: 'data-dragging:scale-x-50' },
    },
    {
      variant: 'bar',
      orientation: 'vertical',
      class: { thumb: 'data-dragging:scale-y-50', track: 'data-first:rounded-xs data-first:rounded-b-[calc(var(--mz-track)/2.5)] data-last:rounded-xs data-last:rounded-t-[calc(var(--mz-track)/2.5)]' },
    },
    // Room for the names of the marks, below or beside the line.
    {
      marked: true,
      orientation: 'horizontal',
      class: { control: 'mb-5' },
    },
    {
      marked: true,
      orientation: 'vertical',
      class: { control: 'me-12' },
    },
  ],
  defaultVariants: {
    variant: 'line',
    orientation: 'horizontal',
    size: 'md',
  },
})
