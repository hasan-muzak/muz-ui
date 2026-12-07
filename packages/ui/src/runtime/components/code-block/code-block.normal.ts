import { tv } from '../../utils/tv'

const body = [
  'relative text-sm leading-relaxed',
  '[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:font-mono [&_pre]:outline-none',
  '[&_pre:focus-visible]:outline-2 [&_pre:focus-visible]:-outline-offset-2 [&_pre:focus-visible]:outline-primary',
]

/** PROVISIONAL styling until the Normal theme references arrive. */
export const codeBlockNormal = tv({
  slots: {
    root: 'group/code relative overflow-hidden rounded-md border border-outline-variant bg-surface-container-low text-on-surface',
    header: 'flex h-9 items-center border-b border-outline-variant bg-surface-container px-3',
    filename: 'font-mono text-sm text-on-surface-variant',
    body,
    copy: 'absolute top-1.5 right-1.5 opacity-0 transition-opacity motion-150 group-focus-within/code:opacity-100 group-hover/code:opacity-100 pointer-coarse:opacity-100',
    /** The button inside the copy button, on the code. */
    button: 'bg-surface-container-highest text-on-surface',
  },
})
