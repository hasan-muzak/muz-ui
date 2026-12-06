import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { ButtonVariant } from '../button/button'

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
export interface FileUploadSlots {
  root?: string
  label?: string
  /** Where files are dropped. */
  zone?: string
  icon?: string
  title?: string
  hint?: string
  support?: string
  description?: string
  error?: string
  list?: string
  /** One file in the list. */
  file?: string
  /** The small picture of a file. */
  thumb?: string
  name?: string
  /** Size and state of a file. */
  meta?: string
  /** The numbers: the size, and how much has been sent. */
  size?: string
}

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
