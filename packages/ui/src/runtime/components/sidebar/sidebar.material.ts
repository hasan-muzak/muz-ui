import { tv } from '../../utils/tv'

/**
 * Material 3 navigation: a rail of sections beside a drawer of rows, as the spec puts a rail
 * and a standard drawer side by side. Folded, the drawer goes and the rail stays; without a
 * rail the drawer becomes one, with only icons.
 */
export const sidebarMaterial = tv({
  slots: {
    root: 'flex h-full min-h-0 shrink-0 text-on-surface',
    rail: '',
    panel: 'flex min-h-0 min-w-0 shrink-0 flex-col overflow-hidden transition-[width] motion-300 ease-standard',
    header: 'flex min-h-14 shrink-0 items-center gap-2 px-3 pt-2',
    // Its arrow points to where it goes.
    toggle: 'rtl:[&_[data-mz-icon]]:-scale-x-100',
    title: 'truncate px-5 pt-3 pb-1 text-sm/5 font-medium text-on-surface-variant',
    body: 'min-h-0 grow overflow-x-hidden overflow-y-auto overscroll-contain',
    list: '',
    footer: 'flex shrink-0 flex-col gap-2 p-3 empty:hidden',
    account: 'shrink-0 border-t border-outline-variant p-2',
  },
  variants: {
    variant: {
      plain: {},
      bordered: { root: 'border-e border-outline-variant', rail: 'border-e border-outline-variant' },
      filled: { root: 'bg-surface-container-low [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    },
    /** The line between the rail and the rows, on its own. Unset, it follows `variant`. */
    railBorder: {
      true: { rail: 'border-e border-outline-variant' },
      false: { rail: 'border-e-0' },
    },
    collapsed: {
      true: { header: 'flex-col justify-center px-0', footer: 'items-center px-0', account: 'flex justify-center px-0' },
    },
    // A size of their own for the text of the rows, through `fontSize`.
    sized: {
      true: { list: '[&_[data-mz-action]]:text-(length:--mz-sidebar-font) [&_[data-mz-action]]:leading-[1.4]' },
    },
    iconSized: {
      true: { list: '[&_[data-mz-action]]:[--mz-icon-size:var(--mz-sidebar-icon)]' },
    },
    /** With a rail, folded is without the drawer. */
    hidden: {
      true: { panel: 'invisible w-0' },
    },
  },
  compoundVariants: [
    // Without the drawer the line between it and the rail would be beside the one at the end.
    {
      hidden: true,
      class: { rail: 'border-e-0' },
    },
  ],
})

export type SidebarUi = ReturnType<typeof sidebarMaterial>
