import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { CopyButtonSlots } from '../copy-button/copy-button'

/** Named parts that accept extra classes through the `ui` prop. */
export type CodeBlockSlots = {
  root?: string
  /** The bar with `filename`. */
  header?: string
  filename?: string
  /** The code, and the copy button on it. */
  body?: string
  /** The copy button. Its parts are `copy…` (`copyButton`, `copyTooltip`, `copyButtonIcon`). */
  copy?: string
  /** The button inside the copy button, as the theme colours it. `copyButton` reaches it as well. */
  button?: string
} & PrefixedSlots<'copy', CopyButtonSlots>

export interface CodeBlockProps extends SurfaceProps {
  /** The source code to show. */
  code: string
  /** Grammar: `vue` (a whole SFC), `vue-html` (a template fragment), `html`, `css`, `js`, `ts`, `json`, `bash`, or any registered language. @default 'vue' */
  lang?: string
  /** Shown in a header bar above the code. */
  filename?: string
  /** Show a copy-to-clipboard button. @default true */
  copyable?: boolean
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CodeBlockSlots
}
