import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const highlightNormal = tv({
  slots: {
    root: '',
    mark: 'rounded-[0.125rem] bg-tone-container text-inherit forced-colors:bg-[Mark] forced-colors:text-[MarkText]',
  },
})
