import type { FieldProps, FieldSlots } from '../field/field'
import type { FileOptions } from '../file-upload/file-upload'

/** Named parts that accept extra classes through the `ui` prop. */
export interface FileFieldSlots extends FieldSlots {
  /** One file, when they are tags. */
  tag?: string
  /** Size beside a name. */
  size?: string
}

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
