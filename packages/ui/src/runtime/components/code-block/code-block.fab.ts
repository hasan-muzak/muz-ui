import { tv } from '../../utils/tv'
import { codeBlockNormal } from './code-block.normal'

/**
 * Fab code block: the raised low surface (#18181c) with 12px corners and a hairline of 10 %
 * white; the file bar on the 5 % fill; the copy button on the blurred overlay surface.
 */
export const codeBlockFab = tv({
  extend: codeBlockNormal,
  slots: {
    root: 'rounded-xl border-outline-variant bg-surface-container-low',
    header: 'h-10 border-outline-variant bg-on-surface/5 px-4',
    filename: 'text-xs tracking-[0.02em]',
    copy: 'top-2 right-2 motion-75',
    button: 'bg-surface-container-highest/70 backdrop-blur-[2.34rem] hover:bg-surface-container-highest',
  },
})
