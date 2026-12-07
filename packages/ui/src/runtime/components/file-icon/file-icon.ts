import type { FileLogoResolver } from '../../utils/file-logo'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

export type FileIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts of a file icon that accept extra classes through the `ui` prop. */
export interface FileIconSlots {
  /** The icon, as wide as its height. `class` goes here too. */
  root?: string
  /** The sheet of paper, an SVG. */
  paper?: string
  /** The format on its band, such as `PDF`. */
  format?: string
  /** The logo of the file's kind, an SVG, in place of the sheet. Only with `logos`. */
  logo?: string
}

export interface FileIconProps {
  /** Name of the file. Its extension is the text and decides the colour. */
  name?: string
  /** Text in place of the extension, such as `CSV`. Up to four letters fit. */
  format?: string
  /** By the kind of file when not set. */
  color?: LabelColor
  /** `xs` 20px, `sm` 24px, `md` 32px, `lg` 40px, `xl` 48px. @default 'md' */
  size?: FileIconSize
  /**
   * The logo of a file by its name, shown in place of the sheet when there is one: `fileLogo`
   * from `@badelellc/ui/code`, or the app's own. Not with `format`.
   */
  logos?: FileLogoResolver
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FileIconSlots
}
