import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const fileFieldNormal = tv({
  slots: {
    // The native control for the form and the browser's checks, which nobody sees.
    native: 'pointer-events-none sr-only',
    text: 'flex items-baseline gap-1.5 group-data-disabled/field:text-on-surface/38',
    /** The end of a name stays: it says what kind of file it is. */
    name: 'flex min-w-0 overflow-hidden',
    start: 'truncate',
    // The end of a name, with its extension.
    end: 'shrink-0',
    // The names of more than one file, as text.
    names: 'truncate',
    // A tag's name and size together.
    fileText: 'flex min-w-0 items-baseline gap-1',
    size: 'shrink-0 font-mono text-[0.6875rem]/4 text-on-surface-variant group-data-disabled/field:text-on-surface/38',
    fileSize: 'shrink-0 font-mono text-[0.625rem] opacity-70',
    preview: '-me-0.5 size-[calc(var(--mz-field-line)+2px)] rounded-xs object-cover',
    container: '',
    outline: '',
    progress: 'size-(--mz-icon-size)',
    trailingIcon: '',
    // A button for the eyes, as tall as the line.
    browse: '-me-2 h-[calc(var(--mz-field-row)-0.5rem)]',
  },
  variants: {
    /** Files are over it, and can be dropped. */
    dragging: {
      true: {
        container: 'bg-tone/8',
        outline: 'border-2 border-dashed border-tone',
      },
    },
  },
})
