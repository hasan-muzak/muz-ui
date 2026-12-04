import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'

/** Named parts that accept extra classes through the `ui` prop. */
export interface CodeBlockSlots {
  root?: string
  header?: string
  filename?: string
  body?: string
  copy?: string
}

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
