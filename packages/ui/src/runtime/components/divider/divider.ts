import type { ClassValue } from '../../utils/tv'

export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerAlign = 'start' | 'center' | 'end'

/** Named parts of the divider that accept extra classes through the `ui` prop. */
export interface DividerSlots {
  /** The line, or both halves of it around a label. `class` goes here too. A quieter line, and not its text, is `[--mz-divider-opacity:0.5]` here. */
  root?: string
  /** The text in the line. */
  label?: string
}

export interface DividerProps {
  /** A vertical one is as tall as the flex row it is in. @default 'horizontal' */
  orientation?: DividerOrientation
  /** Text in the line. Use the default slot for markup. */
  label?: string
  /** Where the text is. @default 'center' */
  align?: DividerAlign
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DividerSlots
}
