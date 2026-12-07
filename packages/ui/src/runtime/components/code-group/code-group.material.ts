import { tv } from '../../utils/tv'

const body = [
  'relative text-sm leading-relaxed outline-none',
  '[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:font-mono [&_pre]:outline-none',
  '[&_pre:focus-visible]:outline-2 [&_pre:focus-visible]:-outline-offset-2 [&_pre:focus-visible]:outline-secondary',
]

/** Not a Material component. A code block with a tab per file, as Material tabs: a line under the selected one. */
export const codeGroupMaterial = tv({
  slots: {
    root: 'group/code relative overflow-hidden rounded-md bg-surface-container text-on-surface',
    header: 'flex min-w-0 border-b border-outline-variant',
    list: 'flex min-w-0 grow overflow-x-auto overscroll-x-contain scrollbar-none',
    tab: [
      'group/tab relative flex h-10 shrink-0 cursor-pointer items-center gap-2 px-4 font-mono text-sm whitespace-nowrap text-on-surface-variant select-none',
      'focus-ring transition-colors motion-150 ease-standard [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)] hover:bg-row-hover hover:text-on-surface current:text-on-surface',
      'after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-0.75 after:rounded-t-full after:bg-primary after:opacity-0 after:transition-opacity after:motion-150 current:after:opacity-100 forced-colors:after:bg-[Highlight]',
    ],
    tabIcon: 'flex size-4 shrink-0 items-center justify-center [--mz-icon-size:1rem]',
    tabLogo: 'size-full',
    tabSymbol: '',
    tabLabel: '',
    body,
    copy: 'absolute top-1.5 right-1.5 opacity-0 transition-opacity motion-150 group-focus-within/code:opacity-100 group-hover/code:opacity-100 pointer-coarse:opacity-100',
    /** The button inside the copy button, on the code. */
    button: 'bg-surface-container-highest text-on-surface',
  },
})
