import type { FieldSlots, TextProps } from '../field/field'

export type TextareaResize = 'auto' | 'vertical' | 'none'

/** Named parts of a textarea that accept extra classes through the `ui` prop: the field's, and its own. */
export type TextareaSlots = FieldSlots & {
  /** Around the textarea, the cell that it and `mirror` share. */
  area?: string
  /** The same text again, unseen, which makes the cell as tall as the text with `resize="auto"`. */
  mirror?: string
  /** The native textarea. */
  input?: string
}

export interface TextareaProps extends TextProps {
  /** Extra classes per part. */
  ui?: TextareaSlots
  /** Lines it has room for, whatever is in it. @default 3 */
  rows?: number
  /** Lines it grows to. After that the text scrolls. */
  maxRows?: number
  /** `auto` grows with the text, `vertical` has a handle to pull. @default 'auto' */
  resize?: TextareaResize
}
