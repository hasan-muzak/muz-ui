import { tv } from '../../utils/tv'

const body = [
  'relative text-sm leading-relaxed outline-none',
  '[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:font-mono [&_pre]:outline-none',
  '[&_pre:focus-visible]:outline-2 [&_pre:focus-visible]:-outline-offset-2 [&_pre:focus-visible]:outline-primary',
]

/** PROVISIONAL styling until the Normal theme references arrive. Tabs as an editor's: the selected one is the code's colour, with a line on top. */
export const codeGroupNormal = tv({
  slots: {
    root: 'group/code relative overflow-hidden rounded-md border border-outline-variant bg-surface-container-low text-on-surface',
    header: 'flex min-w-0 border-b border-outline-variant bg-surface-container',
    list: 'flex min-w-0 grow overflow-x-auto overscroll-x-contain scrollbar-none',
    tab: [
      'group/tab relative -mb-px flex h-9 shrink-0 cursor-pointer items-center gap-2 border-e border-b border-outline-variant px-3 font-mono text-sm whitespace-nowrap text-on-surface-variant select-none',
      'focus-ring transition-colors motion-150 ease-standard [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)] hover:text-on-surface current:border-b-transparent current:bg-surface-container-low current:text-on-surface',
      'after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:bg-primary after:opacity-0 current:after:opacity-100 forced-colors:after:bg-[Highlight]',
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
