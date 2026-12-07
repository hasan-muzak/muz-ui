import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { CopyButtonSlots } from '../copy-button/copy-button'

export type JsonEditorSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Spaces per level, or a tab. */
export type JsonEditorIndent = 2 | 4 | '\t'

/** Where the text does not parse: a message and its place, counted from 1. */
export interface JsonEditorError {
  message: string
  line: number
  column: number
  /** Offset in the text, from 0. */
  offset: number
}

/**
 * Named parts that accept extra classes through the `ui` prop. The editor's own lines,
 * gutter and panels are drawn by CodeMirror and coloured through the theme's tokens;
 * `editor` reaches the element that holds them.
 */
export type JsonEditorSlots = {
  root?: string
  /** The label above, with its `required` mark. */
  label?: string
  required?: string
  /** The box with the line around it: the toolbar and the editor. */
  frame?: string
  /** The row of actions above the text. */
  toolbar?: string
  /** The actions at its start. */
  actions?: string
  /** Where the cursor is: `Ln 3, Col 5`. */
  position?: string
  /** The element CodeMirror draws in, and the text the server sends before it starts. */
  editor?: string
  /** The formatted text the server sends, until the editor runs. */
  fallback?: string
  /** The row below: the description, or the error. */
  support?: string
  description?: string
  /** The message of what does not parse, or of `error`. */
  error?: string
  errorIcon?: string
  errorText?: string
  /** `line 3, column 5` after the message. */
  errorPlace?: string
}
/** The Format button: `format`, `formatLabel`, `formatIcon`. */
& PrefixedSlots<'format', ButtonSlots>
/** The Minify button. */
& PrefixedSlots<'minify', ButtonSlots>
/** The copy button: `copy`, `copyButton`, `copyTooltip`. */
& PrefixedSlots<'copy', CopyButtonSlots>

export interface JsonEditorProps {
  /** Name of the field, above it. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Text below the editor. */
  description?: string
  /** Message in place of the description. Also marks it as invalid. Text that does not parse shows its own. */
  error?: string
  /** Marks it as invalid without a message. */
  invalid?: boolean
  required?: boolean
  /** Can be read, selected and copied, not changed. */
  readonly?: boolean
  disabled?: boolean
  /** Shown while it is empty. */
  placeholder?: string
  /** Name in a submitted form: a hidden input carries the text. */
  name?: string
  /** Spaces per level, or `'\t'`, for Enter, Tab and Format. @default 2 */
  indent?: JsonEditorIndent
  /** Line numbers in the gutter. @default true */
  lineNumbers?: boolean
  /** Arrows in the gutter to fold objects and lists. @default true */
  folding?: boolean
  /** Long lines wrap instead of scrolling sideways. */
  wrap?: boolean
  /** The row of Format, Minify and Copy above the text, with the cursor's place. @default true */
  toolbar?: boolean
  /** Format the text when it is left, if it parses. */
  formatOnBlur?: boolean
  /** Fixed height. A number is pixels, written in rem. Without it the editor grows with the text between `minHeight` and `maxHeight`. */
  height?: number | string
  /** Least height. @default 160 */
  minHeight?: number | string
  /** Most height; then it scrolls. @default 480 */
  maxHeight?: number | string
  /** Text size: `xs` 12px, `sm` 13px, `md` 14px, `lg` 15px, `xl` 16px. @default 'md' */
  size?: JsonEditorSize
  /** Accent family of the line around it and the cursor, while it has focus. @default 'primary' */
  color?: AccentFamily
  /** Corner size, from the theme's shape scale. The theme decides when not set. */
  radius?: Radius
  /** Label of the Format button. @default 'Format' */
  formatLabel?: string
  /** Label of the Minify button. @default 'Minify' */
  minifyLabel?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: JsonEditorSlots
}
