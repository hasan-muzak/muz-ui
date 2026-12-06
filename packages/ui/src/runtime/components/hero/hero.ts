import type { AccentFamily } from '../../color/roles'
import type { ResolvedScheme } from '../../config'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'
import type { LandingLineSpan, LandingMark } from '../landing-frame/landing-frame'
import type { LandingSectionBackground, LandingSectionDivider, LandingSectionPad } from '../landing-section/landing-section'
import type { ShaderPreset, ShaderProps, ShaderSource } from '../shader/shader'

/**
 * - `centered`: everything in the middle, the media below.
 * - `split`: the text on the start side, the media beside it; stacked on a narrow page.
 * - `start`: the text on the start side and the actions at the end, a large media below.
 * - `overlap`: a band in `scheme` (dark by default) with the text, and the media reaching out of it.
 * - `minimal`: one line of title and actions, little space.
 */
export type HeroLayout = 'centered' | 'split' | 'start' | 'overlap' | 'minimal'
/** How large the title is. It also follows the width of the page. */
export type HeroSize = 'md' | 'lg' | 'xl'
/** What lies between a shader or visual and the text. */
export type HeroScrim = 'none' | 'fade' | 'tint'

/** Named parts that accept extra classes through the `ui` prop. */
export interface HeroSlots {
  /** The section around everything. */
  root?: string
  /** The text and the media, as a column or a grid. */
  inner?: string
  /** The announcement, title, description, actions and form. */
  text?: string
  /** The announcement, title and description. */
  copy?: string
  announcement?: string
  title?: string
  /** The words of the title in the accent colour. */
  highlight?: string
  description?: string
  /** The actions and the form. */
  cta?: string
  actions?: string
  form?: string
  /** The box around the media. */
  media?: string
  logos?: string
  /** The `MShader` behind it. */
  shader?: string
  /** What keeps the text readable over the shader or visual. */
  scrim?: string
}

export interface HeroProps {
  /** @default 'centered' */
  layout?: HeroLayout
  /** Size of the title. @default 'lg', 'md' for `minimal` */
  size?: HeroSize
  title?: string
  /** Words of the title to set in the accent colour, such as its last two. Ignored when the title does not have them. */
  highlight?: string
  /** A sentence or two under the title. */
  description?: string
  /** A short line in a pill above the title, such as news. */
  announcement?: string
  /** Makes the announcement a link of the app. */
  announcementTo?: string | object
  /** Makes the announcement a link. */
  announcementHref?: string
  /** Level of the title's heading. One page has one `h1`. @default 1 */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** How it looks. Takes the frame's, else `lined`. `contrast` makes it a dark band unless `scheme` says otherwise. */
  look?: LandingLook
  /** Colour scheme of the band; of the upper band in `overlap` (dark by default there). */
  scheme?: ResolvedScheme
  /** A pattern behind it. `glow` in `soft`, else none. */
  background?: LandingSectionBackground
  /** Lines at its edges, as on a section. */
  divider?: LandingSectionDivider
  /** Mark where its lines cross the rails, as on a section. */
  mark?: LandingMark
  /** How far its lines go, as on a section. */
  lines?: LandingLineSpan
  /** Space above and below. @default 'lg', 'sm' for `minimal` */
  pad?: LandingSectionPad
  /** Thin column lines behind it, as on a section. */
  guides?: number
  /**
   * A shader behind the hero: a built-in one by name (`'mesh'`, `'aurora'` …) or the app's
   * own `{ fragment, uniforms }`. Between the rails in `lined`, so the lines are over it;
   * across the window in the other looks. The `visual` slot goes over it.
   */
  shader?: ShaderPreset | ShaderSource
  /** More for the shader: `speed`, `pointer`, `paused`, `dpr`, `poster`, `uniforms`. */
  shaderProps?: Omit<ShaderProps, 'preset' | 'fragment' | 'class' | 'ui'>
  /**
   * What keeps the text readable over a shader or a visual: `fade` is the page's colour
   * behind the text, fading out; `tint` a veil over all of it. @default 'fade' with a shader, else 'none'
   */
  scrim?: HeroScrim
  /** A box around the media: a border, a shadow or a ring, by the look. @default true */
  mediaFrame?: boolean
  /** Accent family of the announcement, the glow and the tinted parts. The frame's or section's, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: HeroSlots
}
