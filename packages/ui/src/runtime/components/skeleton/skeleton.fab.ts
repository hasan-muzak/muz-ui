import { tv } from '../../utils/tv'
import { skeletonNormal } from './skeleton.normal'

/**
 * Fab skeleton: fabkit's 10 % white fill (the colour of an image not yet loaded), lines with
 * 4px corners and boxes with the card's 12px.
 */
export const skeletonFab = tv({
  extend: skeletonNormal,
  slots: {
    bar: 'bg-on-surface/10',
  },
  variants: {
    shape: {
      text: { bar: 'rounded-xs' },
      box: { root: 'rounded-xl' },
      circle: {},
    },
  },
})
