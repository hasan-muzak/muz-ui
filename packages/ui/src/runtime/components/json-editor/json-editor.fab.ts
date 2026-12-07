import { tv } from '../../utils/tv'
import { jsonEditorNormal } from './json-editor.normal'

/**
 * Fab JSON editor: a fabkit input as large as the code. The 5% wash, a 1px line at 35% that goes
 * to 65% on hover, a 12px corner, and the 2px outline 2px outside it while it has focus. The
 * toolbar sits on the subdued line. The label is above in the secondary text colour.
 */
export const jsonEditorFab = tv({
  extend: jsonEditorNormal,
  slots: {
    root: 'gap-2',
    label: 'font-normal text-on-surface-variant group-data-disabled/editor:opacity-50 group-data-disabled/editor:text-on-surface-variant',
    frame: [
      'rounded-xl border-outline bg-on-surface/5 outline-offset-2 outline-on-surface transition-[border-color,outline-color] motion-75',
      'hover:border-on-surface/65 group-data-invalid/editor:border-tone',
      'has-[.cm-focused]:border-outline has-[.cm-focused]:outline-2 has-[.cm-focused]:outline-solid',
      'group-data-disabled/editor:bg-on-surface/5 group-data-disabled/editor:text-on-surface group-data-disabled/editor:opacity-50',
    ],
    toolbar: 'border-outline-variant bg-transparent',
    description: 'group-data-disabled/editor:text-on-surface-variant',
  },
})
