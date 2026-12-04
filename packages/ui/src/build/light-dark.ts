import type { Plugin } from 'vite'

/** `Features.LightDark` of lightningcss, which is Vite's dependency and not ours. */
const LIGHT_DARK = 1 << 20

/**
 * Stops Vite's CSS minifier from rewriting `light-dark()` for older browsers.
 * Its replacement is resolved where a token is declared, on `<html>`, so
 * `<MProvider scheme="dark">` inside a light page stayed light in production
 * builds. `light-dark()` itself is resolved where the colour is used.
 */
export function keepLightDark(): Plugin {
  return {
    name: 'muz-ui:light-dark',
    config: config => ({
      css: {
        lightningcss: {
          exclude: (config.css?.lightningcss?.exclude ?? 0) | LIGHT_DARK,
        },
      },
    }),
  }
}
