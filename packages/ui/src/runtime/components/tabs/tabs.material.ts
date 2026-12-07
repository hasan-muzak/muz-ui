import { tv } from '../../utils/tv'

/**
 * Material 3 tabs. `lg` is as tall as in the spec; the default is tighter, like the
 * buttons. `tonal` and `segmented` are not in the spec, where buttons do their work.
 */
export const tabsMaterial = tv({
  slots: {
    root: 'flex min-w-0 text-start',
    header: 'relative flex min-w-0 shrink-0 items-center gap-3',
    bar: 'relative flex min-w-0',
    // A stacking context: the indicator passes behind the text of the other tabs. Tabs out of sight fade.
    list: [
      'relative isolate flex min-w-0 grow overflow-auto overscroll-x-contain scrollbar-none',
      'data-more-end:[--mz-fade-end:2.5rem] data-more-start:[--mz-fade-start:2.5rem]',
      'data-more-end:[mask-image:var(--mz-fade)] data-more-start:[mask-image:var(--mz-fade)]',
      '[--mz-fade:linear-gradient(to_right,transparent_calc(var(--mz-fade-start,0px)*0.6),black_var(--mz-fade-start,0px),black_calc(100%-var(--mz-fade-end,0px)),transparent_calc(100%-var(--mz-fade-end,0px)*0.6))]',
      'rtl:[--mz-fade:linear-gradient(to_left,transparent_calc(var(--mz-fade-start,0px)*0.6),black_var(--mz-fade-start,0px),black_calc(100%-var(--mz-fade-end,0px)),transparent_calc(100%-var(--mz-fade-end,0px)*0.6))]',
    ],
    scroll: 'absolute inset-y-0 my-auto flex size-6 cursor-pointer items-center justify-center rounded-pill text-on-surface-variant transition-colors motion-150 [--mz-icon-size:1.125rem] hover:bg-row-hover hover:text-on-surface rtl:-scale-x-100 pointer-coarse:hidden',
    scrollIcon: '',
    actions: 'ms-auto flex shrink-0 items-center gap-1',
    tab: [
      'group/tab relative flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap text-on-surface-variant select-none',
      'focus-ring transition-[background-color,color] motion-150 ease-standard [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)] hover:text-on-surface',
      'data-disabled:pointer-events-none data-disabled:text-on-surface/38 forced-colors:data-disabled:text-[GrayText]',
    ],
    content: 'flex h-full items-center justify-center rounded-[inherit]',
    icon: 'flex shrink-0',
    iconSymbol: '',
    spinner: '',
    label: '',
    badge: 'flex shrink-0',
    indicator: 'pointer-events-none absolute -z-10 opacity-0 group-current/tab:opacity-100 group-data-disabled/tab:grayscale forced-colors:z-auto',
    panel: 'min-w-0 grow focus-ring text-sm/5',
  },
  variants: {
    variant: {
      primary: {
        tab: 'current:text-tone current:hover:text-tone',
        indicator: 'bg-tone forced-colors:bg-[Highlight]',
      },
      secondary: {
        tab: 'current:text-on-surface',
        indicator: 'bg-tone forced-colors:bg-[Highlight]',
      },
      tonal: {
        tab: 'rounded-pill current:text-tone current:hover:text-tone',
        indicator: 'inset-0 rounded-[inherit] bg-tone-tint forced-colors:border-2 forced-colors:border-[Highlight] forced-colors:bg-transparent',
      },
      segmented: {
        bar: 'rounded-sm bg-surface-container-high forced-colors:border',
        // Here and not on the bar, which would cut off the shadow
        list: 'rounded-[inherit] p-0.5',
        tab: 'rounded-xs current:text-on-surface',
        indicator: 'inset-0 rounded-[inherit] bg-surface-bright shadow-elevation-1 forced-colors:border-2 forced-colors:border-[Highlight] forced-colors:bg-transparent',
      },
    },
    // Tabs on a line, or tabs that are boxes themselves.
    boxed: {
      true: { header: '', bar: 'max-w-full' },
      false: { header: 'before:absolute before:border-outline-variant', bar: 'grow' },
    },
    size: {
      xs: { tab: 'text-[0.6875rem]/4 [--mz-icon-size:0.875rem]', content: 'gap-1' },
      sm: { tab: 'text-xs/4 [--mz-icon-size:1rem]', content: 'gap-1.5' },
      md: { tab: 'text-sm/5 [--mz-icon-size:1.125rem]', content: 'gap-2' },
      lg: { tab: 'text-sm/5 [--mz-icon-size:1.25rem]', content: 'gap-2' },
      xl: { tab: 'text-base/6 [--mz-icon-size:1.5rem]', content: 'gap-2.5' },
    },
    orientation: {
      horizontal: { root: 'flex-col', panel: 'pt-4' },
      vertical: {
        root: 'items-start',
        header: 'flex-col items-stretch self-stretch',
        bar: 'flex-col grow-0',
        list: 'flex-col',
        tab: 'justify-start',
        panel: 'ps-5 pt-2',
      },
    },
    align: {
      start: {},
      center: { list: 'justify-center-safe' },
      end: { list: 'justify-end-safe' },
    },
    stretch: {
      true: { bar: 'grow', tab: 'grow basis-0' },
    },
    stacked: {
      true: { content: 'flex-col justify-center gap-0.5' },
    },
    animated: {
      true: { panel: 'data-[state=active]:animate-fade-in' },
    },
  },
  compoundVariants: [
    // The line
    {
      boxed: false,
      orientation: 'horizontal',
      class: { header: 'before:inset-x-0 before:bottom-0 before:border-b' },
    },
    {
      boxed: false,
      orientation: 'vertical',
      class: { header: 'before:inset-y-0 before:end-0 before:border-e' },
    },
    // The mark on it: as wide as the text, or as the tab
    {
      variant: 'primary',
      orientation: 'horizontal',
      class: { content: 'relative', indicator: 'inset-x-0 bottom-0 h-0.75 rounded-t-xs' },
    },
    {
      variant: 'secondary',
      orientation: 'horizontal',
      class: { indicator: 'inset-x-0 bottom-0 h-0.5' },
    },
    {
      variant: 'primary',
      orientation: 'vertical',
      class: { indicator: 'inset-y-0 end-0 w-0.75 rounded-s-xs' },
    },
    {
      variant: 'secondary',
      orientation: 'vertical',
      class: { indicator: 'inset-y-0 end-0 w-0.5' },
    },
    // Boxes
    {
      boxed: true,
      align: 'center',
      class: { bar: 'mx-auto' },
    },
    {
      boxed: true,
      align: 'end',
      class: { bar: 'ms-auto' },
    },
    {
      variant: 'tonal',
      class: { list: 'gap-1' },
    },
    // Heights
    {
      boxed: false,
      size: 'xs',
      class: { tab: 'h-7 px-2.5' },
    },
    {
      boxed: false,
      size: 'sm',
      class: { tab: 'h-9 px-3' },
    },
    {
      boxed: false,
      size: 'md',
      class: { tab: 'h-9 px-3.5' },
    },
    {
      boxed: false,
      size: 'lg',
      class: { tab: 'h-12 px-4' },
    },
    {
      boxed: false,
      size: 'xl',
      class: { tab: 'h-14 px-5' },
    },
    {
      boxed: true,
      size: 'xs',
      class: { tab: 'h-5 px-2' },
    },
    {
      boxed: true,
      size: 'sm',
      class: { tab: 'h-6 px-2.5' },
    },
    {
      boxed: true,
      size: 'md',
      class: { tab: 'h-7 px-3' },
    },
    {
      boxed: true,
      size: 'lg',
      class: { tab: 'h-9 px-4' },
    },
    {
      boxed: true,
      size: 'xl',
      class: { tab: 'h-11 px-5' },
    },
    {
      stacked: true,
      size: 'xs',
      class: { tab: 'h-10' },
    },
    {
      stacked: true,
      size: 'sm',
      class: { tab: 'h-11' },
    },
    {
      stacked: true,
      size: 'md',
      class: { tab: 'h-13' },
    },
    {
      stacked: true,
      size: 'lg',
      class: { tab: 'h-16' },
    },
    {
      stacked: true,
      size: 'xl',
      class: { tab: 'h-18' },
    },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    orientation: 'horizontal',
    align: 'start',
  },
})
