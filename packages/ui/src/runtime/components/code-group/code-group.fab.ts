import { tv } from '../../utils/tv'
import { codeGroupNormal } from './code-group.normal'

/**
 * Fab code group: the code block's surface (#18181c, 12px corners, a 10 % hairline) with the
 * file bar on the 5 % fill. Tabs are fabkit's small ghost buttons: secondary text, a 15 % fill
 * on hover and when selected. Logos are grey until their tab is selected, as the rest of Fab is.
 */
export const codeGroupFab = tv({
  extend: codeGroupNormal,
  slots: {
    root: 'rounded-xl border-outline-variant bg-surface-container-low',
    header: 'items-center border-outline-variant bg-on-surface/5 px-2 py-2',
    list: 'gap-1',
    tab: [
      'mb-0 h-8 rounded-md border-0 px-3 font-sans text-xs/[1.3] tracking-[0.03em]',
      'motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:bg-on-surface/15 current:bg-on-surface/15 after:hidden',
    ],
    tabLogo: 'opacity-65 grayscale transition-[filter,opacity] motion-75 group-hover/tab:opacity-100 group-current/tab:opacity-100 group-current/tab:grayscale-0',
    copy: 'top-2 right-2 motion-75',
    button: 'bg-surface-container-highest/70 backdrop-blur-[2.34rem] hover:bg-surface-container-highest',
  },
})
