import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots, ButtonVariant } from '../button/button'
import type { FileIconSlots } from '../file-icon/file-icon'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { ProgressCircleSlots } from '../progress-circle/progress-circle'

/** A file that is on the server already. Extra fields, such as an id, stay with it. */
export interface UploadedFile {
  name: string
  /** In bytes. */
  size?: number
  /** Pictures are shown from here, and the name links to it. */
  url?: string
  [key: string]: unknown
}

export type UploadItem = File | UploadedFile
export type FileUploadVariant = 'area' | 'row' | 'button'
export type FileUploadSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type UploadStatus = 'idle' | 'waiting' | 'uploading' | 'done' | 'error'

/** A file that was not taken, and why. */
export interface RejectedFile {
  file: File
  reason: 'type' | 'size' | 'count'
}

export interface UploadContext {
  /** Aborted when the file is removed or the component goes away. Hand it to `fetch`. */
  signal: AbortSignal
  /** How much has been sent, from 0 to 1. */
  onProgress: (fraction: number) => void
}

/** Sends one file. What it returns takes the place of the file in `v-model`. */
export type UploadFunction = (file: File, context: UploadContext) => Promise<UploadedFile | void>

/** Named parts that accept extra classes through the `ui` prop. */
export type FileUploadSlots = {
  /** Around everything. `class` goes here too. */
  root?: string
  /** The label above the zone. */
  label?: string
  /** The star of a `required` field. */
  required?: string
  /** Where files are dropped. */
  zone?: string
  /** The file input over the zone, invisible. */
  input?: string
  /** The icon in the zone. */
  icon?: string
  /** The title and the hint in the zone. */
  text?: string
  /** What to do, in the zone. */
  title?: string
  /** What may be chosen, in the zone. */
  hint?: string
  /** The Browse button. It only looks like one: the input is the real one. */
  button?: string
  /** Below the zone: the description or the errors. */
  support?: string
  /** The `description`. */
  description?: string
  /** An error, with its icon. */
  error?: string
  /** The list of files. */
  list?: string
  /** One file in the list. */
  file?: string
  /** The small picture of a file. */
  thumb?: string
  /** The picture of an image in it. */
  preview?: string
  /** The name of a file and the line below it. */
  details?: string
  /** The name of a file, a link when it has a `url`. */
  name?: string
  /** Size and state of a file. */
  meta?: string
  /** The numbers: the size, and how much has been sent. */
  size?: string
  /** What is said of a file instead of its size, such as Waiting. */
  note?: string
  /** The tick of a file that has been sent. */
  doneIcon?: string
  /** The bar of a file being sent, with `progress: 'bar'`. */
  progress?: string
  /** At the end of a file: Retry and the remove button. */
  actions?: string
  /** Around the remove button and the circle on it. */
  remove?: string
  /** The circle of a file being sent, with `progress: 'circle'`. */
  circle?: string
} & PrefixedSlots<'button', ButtonSlots>
& PrefixedSlots<'retry', ButtonSlots>
& PrefixedSlots<'removeButton', ButtonSlots>
& PrefixedSlots<'fileIcon', FileIconSlots>
& PrefixedSlots<'progress', ProgressBarSlots>
& PrefixedSlots<'circle', ProgressCircleSlots>

/** Which files are possible, and how they are sent. */
export interface FileOptions {
  /** More than one file. `v-model` is then a list. */
  multiple?: boolean
  /** Types that are possible, as for a file input: `image/*`, `.pdf,.docx`. Dropped files are checked as well. */
  accept?: string
  /** Largest size of a file, in bytes. */
  maxSize?: number
  /** With `multiple`: files at most. */
  maxFiles?: number
  /** Sends a file as soon as it is chosen. Three at a time. Without it the files are yours to send. */
  upload?: UploadFunction
  /** Below a file that could not be sent. A function receives what was thrown. @default 'Upload failed' */
  failedMessage?: string | ((error: unknown) => string)
  /** For files of another type. `{name}` is replaced. @default 'This type of file is not possible: {name}' */
  typeMessage?: string
  /** For files that are too large. `{name}` and `{max}` are replaced. @default 'Larger than {max}: {name}' */
  sizeMessage?: string
  /** For files over `maxFiles`. `{name}` and `{max}` are replaced. @default 'No room for {name}. The limit is {max}.' */
  countMessage?: string
}

export interface FileUploadProps extends FileOptions {
  /** `area` is a large box, `row` a low one, `button` only a button. Files can be dropped on each. @default 'area' */
  variant?: FileUploadVariant
  /** Accent family, while files are over it. @default 'primary' */
  color?: AccentFamily
  /** Space, text and the picker's button, from `xs` to `xl`. @default 'md' */
  size?: FileUploadSize
  /** Name of the field, above it. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Material Symbols icon in the box. `false` for none. @default 'cloud_upload' */
  icon?: string | false
  /** Text in the box. Not on a touch screen, where nothing can be dropped. @default 'Drop a file here', or 'Drop files here' with `multiple` */
  title?: string
  /** Smaller text in the box, such as `PNG or JPG, up to 5 MB`. */
  hint?: string
  /** Text of the button. @default 'Browse files' */
  browseLabel?: string
  /** Look of that button. @default 'text' */
  browseVariant?: ButtonVariant
  /** Text below. */
  description?: string
  /** Message in place of the description. Also marks it as invalid. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** The files can be seen, not changed. */
  readonly?: boolean
  disabled?: boolean
  /** Name in a submitted form. It has the files that were chosen, not those that are on the server. Not used with `upload`. */
  name?: string
  /** While a file is sent: a `bar` below its name, or a `circle` around the button that stops it. @default 'bar' */
  progress?: 'bar' | 'circle'
  /** Leave the list of files out, to show them your own way. */
  hideFiles?: boolean
  /** Accessible name of the button that removes a file. @default 'Remove' */
  removeLabel?: string
  /** Text of the button that sends a file again. @default 'Try again' */
  retryLabel?: string
  /** Below a file that waits for its turn. @default 'Waiting' */
  waitingLabel?: string
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FileUploadSlots
}
