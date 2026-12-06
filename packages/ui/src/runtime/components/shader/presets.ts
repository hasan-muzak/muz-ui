import type { ShaderPreset } from './shader'

/**
 * The uniforms every `MShader` sets, declared for GLSL ES 1.0. Put it at the start of a
 * fragment shader of your own, or declare only the ones it uses.
 *
 * - `u_time`: seconds, times `speed`. `u_resolution`: the canvas in device pixels. `u_dpr`:
 *   device pixels per CSS pixel, for sizes that should not shrink on a sharp screen.
 * - `u_mouse`: the pointer from 0 to 1, origin at the bottom left, smoothed; the middle without `pointer`.
 * - `u_scheme`: 0 in light, 1 in dark. `u_tone`, `u_surface`, `u_onSurface`: the theme's
 *   colours where the shader is, in sRGB from 0 to 1, so it follows the theme and the scheme.
 */
export const SHADER_HEADER = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_dpr;
uniform vec2 u_mouse;
uniform float u_scheme;
uniform vec3 u_tone;
uniform vec3 u_surface;
uniform vec3 u_onSurface;
`

/** Hash and value noise, shared by the presets. */
const NOISE = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}
/* A second colour from the tone, a little turned, so a gradient of one tone is not flat. */
vec3 toneTwo() {
  return mix(u_tone, u_tone.brg, 0.35);
}
/* How strong colour may be: less in dark, where a little light goes far. */
float strength() {
  return mix(0.36, 0.34, u_scheme);
}
/* A grain of a fraction of a step against banding. */
vec3 dither(vec3 c) {
  return c + (hash(gl_FragCoord.xy) - 0.5) / 255.0;
}
`

/** Soft blobs of the tone that drift over the surface; one follows the pointer. */
const mesh = `${SHADER_HEADER}${NOISE}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time * 0.12;
  vec2 c1 = vec2((0.25 + 0.15 * sin(t * 1.3)) * aspect, 0.75 + 0.12 * cos(t * 1.1));
  vec2 c2 = vec2((0.78 + 0.12 * cos(t * 0.9)) * aspect, 0.62 + 0.18 * sin(t * 1.4));
  vec2 c3 = vec2((0.5 + 0.25 * sin(t * 0.7 + 1.0)) * aspect, 0.15 + 0.1 * sin(t));
  vec2 c4 = vec2(u_mouse.x * aspect, u_mouse.y);
  float w1 = exp(-dot(p - c1, p - c1) * 3.0);
  float w2 = exp(-dot(p - c2, p - c2) * 3.5);
  float w3 = exp(-dot(p - c3, p - c3) * 2.5);
  float w4 = exp(-dot(p - c4, p - c4) * 6.0) * 0.6;
  vec3 col = u_surface;
  col = mix(col, u_tone, w1 * strength());
  col = mix(col, toneTwo(), w2 * strength());
  col = mix(col, mix(u_tone, u_surface, 0.5), w3 * strength());
  col = mix(col, toneTwo(), w4 * strength());
  gl_FragColor = vec4(dither(col), 1.0);
}
`

/** Curtains of light that hang from the top and sway. */
const aurora = `${SHADER_HEADER}${NOISE}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t = u_time * 0.08;
  float x = uv.x * 3.0;
  float curtain = fbm(vec2(x + t, t * 0.5)) * 0.6 + fbm(vec2(x * 2.0 - t * 1.3, 3.0)) * 0.4;
  float edge = 0.55 + 0.25 * curtain;
  float band = smoothstep(edge - 0.35, edge, uv.y) * (1.0 - smoothstep(edge, edge + 0.08, uv.y));
  float rays = 0.65 + 0.35 * noise(vec2(uv.x * 40.0, t * 2.0));
  float glow = band * rays;
  float top = smoothstep(0.3, 1.0, uv.y) * 0.35;
  vec3 col = mix(u_surface, mix(u_tone, toneTwo(), uv.x), (glow + top) * strength());
  gl_FragColor = vec4(dither(col), 1.0);
}
`

/** A quiet gradient of the tone with film grain. */
const grain = `${SHADER_HEADER}${NOISE}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t = u_time * 0.05;
  float g = fbm(uv * 2.0 + vec2(t, -t * 0.7));
  float light = smoothstep(0.2, 1.0, uv.y * 0.6 + g * 0.7);
  vec3 col = mix(u_surface, mix(u_tone, toneTwo(), g), light * strength() * 0.8);
  float speck = hash(floor(gl_FragCoord.xy / u_dpr) + floor(u_time * 12.0)) - 0.5;
  col += speck * mix(0.06, 0.08, u_scheme);
  gl_FragColor = vec4(col, 1.0);
}
`

/** A grid of dots in the text's colour that a wave passes through. */
const dots = `${SHADER_HEADER}${NOISE}
void main() {
  float size = 16.0 * u_dpr;
  vec2 cell = floor(gl_FragCoord.xy / size);
  vec2 local = mod(gl_FragCoord.xy, size) - size * 0.5;
  vec2 uv = cell * size / u_resolution;
  vec2 m = u_mouse;
  float d = distance(vec2(uv.x * u_resolution.x / u_resolution.y, uv.y), vec2(m.x * u_resolution.x / u_resolution.y, m.y));
  float wave = 0.5 + 0.5 * sin(d * 9.0 - u_time * 1.6);
  float n = noise(cell * 0.15 + u_time * 0.1);
  float radius = (0.8 + 1.6 * wave * n) * u_dpr;
  float dotMask = 1.0 - smoothstep(radius - u_dpr * 0.75, radius + u_dpr * 0.75, length(local));
  vec3 ink = mix(u_onSurface, u_tone, wave * 0.6);
  vec3 col = mix(u_surface, ink, dotMask * (0.12 + 0.28 * wave));
  gl_FragColor = vec4(col, 1.0);
}
`

/** Thin lines that flow across like a stream. */
const lines = `${SHADER_HEADER}${NOISE}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t = u_time * 0.15;
  float y = uv.y + 0.08 * sin(uv.x * 4.0 + t * 2.0) + 0.12 * fbm(vec2(uv.x * 1.5 - t, t * 0.3));
  float count = 28.0;
  float f = fract(y * count);
  float width = 1.2 * u_dpr * count / u_resolution.y;
  float line = 1.0 - smoothstep(0.0, width, min(f, 1.0 - f));
  float fade = smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.5, uv.y);
  vec3 ink = mix(u_tone, toneTwo(), uv.x);
  vec3 col = mix(u_surface, ink, line * fade * strength() * 0.8);
  gl_FragColor = vec4(dither(col), 1.0);
}
`

/** Slow, low-contrast plasma of the tone. */
const plasma = `${SHADER_HEADER}${NOISE}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;
  float t = u_time * 0.25;
  float v = sin(uv.x * 3.0 + t) + sin((uv.y * 3.0 + t) * 0.8) + sin((uv.x + uv.y) * 2.5 + t * 1.3) + sin(length(uv * 4.0) - t);
  v = 0.5 + 0.125 * v;
  vec3 col = mix(u_surface, mix(u_tone, toneTwo(), v), smoothstep(0.25, 0.9, v) * strength() * 0.85);
  gl_FragColor = vec4(dither(col), 1.0);
}
`

/**
 * A print screen: rows of dots of the tone whose size draws nested diamonds that widen from
 * a point at the end side, under a slow drift, so it is a picture and not a texture. The
 * dots go to nothing where the picture is light, which leaves the page for the text.
 */
const halftone = `${SHADER_HEADER}${NOISE}
void main() {
  float size = 7.0 * u_dpr;
  // Every other row is half a step along, as on a print screen.
  vec2 g = gl_FragCoord.xy / size;
  g.x += mod(floor(g.y), 2.0) * 0.5;
  vec2 cell = floor(g);
  vec2 local = (fract(g) - 0.5) * size;
  vec2 centre = (cell + 0.5) * size;
  centre.x -= mod(cell.y, 2.0) * 0.5 * size;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 uv = centre / u_resolution;
  vec2 focus = mix(vec2(0.78, 0.5), u_mouse, 0.12);
  vec2 p = vec2((uv.x - focus.x) * aspect, uv.y - focus.y);
  float t = u_time * 0.12;
  float d = abs(p.x) + abs(p.y) * 1.25;
  float rings = 0.5 + 0.5 * cos(d * 13.0 - t * 5.0);
  float reach = smoothstep(1.15, 0.05, d);
  float drift = fbm(uv * vec2(aspect, 1.0) * 2.4 + vec2(t, -t * 0.6));
  float v = clamp(rings * reach * (0.55 + 0.75 * drift), 0.0, 1.0);
  v = smoothstep(0.08, 0.95, v);
  float radius = v * size * 0.46;
  float edge = u_dpr * 0.6;
  float mask = (1.0 - smoothstep(radius - edge, radius + edge, length(local))) * step(0.02, v);
  vec3 ink = mix(u_tone, toneTwo(), drift * 0.6);
  vec3 col = mix(u_surface, ink, mask * mix(0.55, 0.95, v));
  gl_FragColor = vec4(col, 1.0);
}
`

/** The built-in fragment shaders, made of the tone and the surface so they follow the theme. */
export const SHADER_PRESETS: Record<ShaderPreset, string> = {
  mesh,
  aurora,
  grain,
  dots,
  lines,
  plasma,
  halftone,
}
