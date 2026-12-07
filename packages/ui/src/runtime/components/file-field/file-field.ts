import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { FieldProps, FieldSlots } from '../field/field'
import type { FileOptions } from '../file-upload/file-upload'
import type { ProgressCircleSlots } from '../progress-circle/progress-circle'
import type { TagSlots } from '../tag/tag'

/** Named parts that accept extra classes through the `ui` prop: the field's, its own, and those of the tags, the progress and the browse button under their names. */
export type FileFieldSlots = FieldSlots & {
  /** The native control for the form and the browser's checks, which nobody sees. */
  native?: string
  /** The box, which shows where files can be dropped. */
  container?: string
  /** Its line, dashed while files are over it. */
  outline?: string
  /** The picture of an image, in place of the icon. */
  preview?: string
  /** The name and size of one file, as text. */
  text?: string
  /** A name, whose end stays when it is cut. */
  name?: string
  /** The start of a name, which is cut. */
  start?: string
  /** The end of a name, with its extension. */
  end?: string
  /** The names of more than one file, as text. */
  names?: string
  /** Size beside a name. */
  size?: string
  /** One file, when they are tags. */
  tag?: string
  /** A tag's name and size together. */
  fileText?: string
  /** Size in a tag. */
  fileSize?: string
  /** The circle while files are sent. */
  progress?: string
  /** The icon of `trailingIcon`. */
  trailingIcon?: string
  /** The button of `browseLabel`. */
  browse?: string
} & PrefixedSlots<'tag', TagSlots>
& PrefixedSlots<'progress', ProgressCircleSlots>
& PrefixedSlots<'browse', ButtonSlots>

export interface FileFieldProps extends Omit<FieldProps, 'ui' | 'icon'>, FileOptions {
  /** Material Symbols icon before the text. A picture takes its place. `false` for none. @default 'attach_file' */
  icon?: string | false
  /** Shown when there is no file. With a floating label only while it has focus. */
  placeholder?: string
  /** With `multiple`: shows each file as a tag that can be removed. Otherwise their names are text. @default true */
  tags?: boolean
  /** Tags at most. The others are a number. */
  maxTags?: number
  /** Shows how large each file is. @default true */
  showSize?: boolean
  /** Shows how many files there are, how many there can be with `maxFiles`, and how large they are together. */
  counter?: boolean
  /** Shows a button that takes the files out. @default true */
  clearable?: boolean
  /** Accessible name of that button. @default 'Clear' */
  clearLabel?: string
  /** Text of a button at the end. The whole field opens the window to choose files, with or without it. */
  browseLabel?: string
  /** What the button in a tag does, read before the name. @default 'Remove' */
  removeLabel?: string
  /** Name of the button that sends files again that could not be sent. @default 'Try again' */
  retryLabel?: string
  /** Extra classes per part. */
  ui?: FileFieldSlots
}
