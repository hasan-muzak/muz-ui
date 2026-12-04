import type { TextProps } from '../field/field'

export type TextareaResize = 'auto' | 'vertical' | 'none'

export interface TextareaProps extends TextProps {
  /** Lines it has room for, whatever is in it. @default 3 */
  rows?: number
  /** Lines it grows to. After that the text scrolls. */
  maxRows?: number
  /** `auto` grows with the text, `vertical` has a handle to pull. @default 'auto' */
  resize?: TextareaResize
}
