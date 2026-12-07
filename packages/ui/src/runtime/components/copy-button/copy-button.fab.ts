import { tv } from '../../utils/tv'
import { copyButtonNormal } from './copy-button.normal'

/** Fab copy button: secondary text that turns primary under the pointer, fabkit's fast ease. */
export const copyButtonFab = tv({
  extend: copyButtonNormal,
  slots: {
    button: 'transition-colors motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
  },
})
