import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

export type FileIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface FileIconProps {
  /** Name of the file. Its extension is the text and decides the colour. */
  name?: string
  /** Text in place of the extension, such as `CSV`. Up to four letters fit. */
  format?: string
  /** By the kind of file when not set. */
  color?: LabelColor
  /** `xs` 20px, `sm` 24px, `md` 32px, `lg` 40px, `xl` 48px. @default 'md' */
  size?: FileIconSize
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
}
