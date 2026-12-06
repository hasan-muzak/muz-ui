import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'

/** The built-in shaders. All are made of the tone and the surface, so they follow the theme and the scheme. */
export type ShaderPreset = 'mesh' | 'aurora' | 'grain' | 'dots' | 'lines' | 'plasma' | 'halftone'

/**
 * A value for a uniform: a number (`float`, `int`, `bool`), an array of 2 to 4 numbers
 * (`vec2` … `vec4`), or a CSS colour (`'#0b57d0'`, `'rgb(…)'`) for a `vec3` or `vec4`.
 */
export type ShaderUniformValue = number | boolean | readonly number[] | string
/** Uniforms by their name in the shader. A name the shader does not use is skipped. */
export type ShaderUniforms = Record<string, ShaderUniformValue>

/** A shader of the app's own: its fragment source and its uniforms. */
export interface ShaderSource {
  fragment: string
  uniforms?: ShaderUniforms
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface ShaderSlots {
  root?: string
  /** What shows until the first frame is drawn, and where WebGL is missing. */
  fallback?: string
  canvas?: string
  /** What the default slot puts over the shader. */
  content?: string
}

export interface ShaderProps {
  /** A built-in shader, used when there is no `fragment`. @default 'mesh' */
  preset?: ShaderPreset
  /**
   * A fragment shader of GLSL ES 1.0, or 3.0 when it starts with `#version 300 es` (then
   * WebGL 2 is needed). It is given the uniforms in `SHADER_HEADER` and `uniforms`.
   */
  fragment?: string
  /** Values of the shader's own uniforms. Reactive: a change shows in the next frame. */
  uniforms?: ShaderUniforms
  /** How fast `u_time` runs. @default 1 */
  speed?: number
  /** Stops time, and drawing, where it is. */
  paused?: boolean
  /** Most device pixels per CSS pixel the canvas has. Fewer is cheaper. @default 2 */
  dpr?: number
  /** A picture shown until the shader draws, and where WebGL is missing. Without it a gradient of the tone. */
  poster?: string
  /** Follow the pointer into `u_mouse`, smoothed. */
  pointer?: boolean
  /** Accent family of `u_tone`. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** Turn animations off (or back on with `false`): one still frame is drawn. Inherits from the provider; reduced motion does the same. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ShaderSlots
}
