import type { ClassValue } from '../../utils/tv'

export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerAlign = 'start' | 'center' | 'end'

/** Named parts of the divider that accept extra classes through the `ui` prop. */
export interface DividerSlots {
  root?: string
  label?: string
}

export interface DividerProps {
  /** A vertical one is as tall as the flex row it is in. @default 'horizontal' */
  orientation?: DividerOrientation
  /** Text in the line. Use the default slot for markup. */
  label?: string
  /** Where the text is. @default 'center' */
  align?: DividerAlign
  /** How strong the line is, from 0 to 1. The text in it stays as it is. @default 1 */
  opacity?: number
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DividerSlots
}
