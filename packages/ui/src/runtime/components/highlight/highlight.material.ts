import { tv } from '../../utils/tv'

/** Material has no such thing. No bold: the text would move while someone types. */
export const highlightMaterial = tv({
  slots: {
    root: '',
    mark: 'rounded-[0.125rem] bg-tone-container text-inherit forced-colors:bg-[Mark] forced-colors:text-[MarkText]',
  },
})
