import type { FileLogoResolver } from '../../utils/file-logo'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { CopyButtonSlots } from '../copy-button/copy-button'

/** One file of a code group. */
export interface CodeGroupFile {
  /** The file's name, also with a path: `src/user.schema.ts`. Says the grammar and the logo, and is the tab's text. */
  name: string
  /** The source code. */
  code: string
  /** Grammar, when the name does not say it, such as `vue-html`. */
  lang?: string
  /** Text of the tab in place of the name, such as `pnpm`. Also what groups with the same `syncKey` agree on. */
  label?: string
  /** A Material Symbols icon in place of the logo. */
  icon?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export type CodeGroupSlots = {
  root?: string
  /** The bar with the tabs. */
  header?: string
  /** The row of tabs, which scrolls when they do not fit. */
  list?: string
  /** Every tab. */
  tab?: string
  /** Around the logo or the icon of a tab. */
  tabIcon?: string
  /** The logo itself, an SVG. */
  tabLogo?: string
  /** The icon of a file without a logo, or with `icon`. */
  tabSymbol?: string
  /** The text of a tab. */
  tabLabel?: string
  /** The code of the selected file, and the copy button on it. */
  body?: string
  /** The copy button. Its parts are `copy…` (`copyButton`, `copyTooltip`, `copyButtonIcon`). */
  copy?: string
  /** The button inside the copy button, as the theme colours it. `copyButton` reaches it as well. */
  button?: string
} & PrefixedSlots<'copy', CopyButtonSlots>

export interface CodeGroupProps extends SurfaceProps {
  /** The files, one tab each. */
  files: CodeGroupFile[]
  /**
   * Groups with the same key show the same tab: picking `pnpm` in one picks it in all of them,
   * and the choice is remembered in the browser. Tabs are matched by their text.
   */
  syncKey?: string
  /** The logo of a file by its name. `false` shows no icons. The built-in set when not set. */
  logos?: FileLogoResolver | false
  /** Show a copy-to-clipboard button for the selected file. @default true */
  copyable?: boolean
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CodeGroupSlots
}
