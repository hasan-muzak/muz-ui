import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { argbFromHex, Hct } from '@material/material-color-utilities'
import { describe, expect, it } from 'vitest'
import { COLOR_ROLES, generateScheme, generateSchemeCss, schemeToTokens } from '../src/color'
import { defaultColorCss } from '../src/color/default-css'

const HEX = /^#[0-9a-f]{6}$/

describe('generateScheme', () => {
  it.each(['material', 'normal'] as const)('%s provides every role in both schemes', (theme) => {
    const scheme = generateScheme({ theme })
    for (const role of COLOR_ROLES) {
      expect(scheme.light[role], `light ${role}`).toMatch(HEX)
      expect(scheme.dark[role], `dark ${role}`).toMatch(HEX)
    }
  })

  it('is grey without a brand colour, with primary the colour of the text', () => {
    // HCT gives even pure white a chroma near 3; a grey with a visible hue is past 6.
    const { light, dark } = generateScheme()
    for (const role of [
      'background',
      'surface',
      'surface-container',
      'outline-variant',
      'on-surface-variant',
      'primary',
      'secondary-container',
    ] as const) {
      expect(Hct.fromInt(argbFromHex(light[role])).chroma, `light ${role}`).toBeLessThan(5)
      expect(Hct.fromInt(argbFromHex(dark[role])).chroma, `dark ${role}`).toBeLessThan(5)
    }
    expect(light.primary).toBe(light['on-surface'])
    expect(dark.primary).toBe(dark['on-surface'])
  })

  it('puts cards a step lighter than the page in both schemes, and the window apart', () => {
    const tone = (hex: string) => Hct.fromInt(argbFromHex(hex)).tone
    const { light, dark } = generateScheme()
    expect(light.background).toBe('#f5f5f5')
    expect(light.surface).toBe('#ffffff')
    expect(tone(dark.surface)).toBeGreaterThan(tone(dark.background))
    expect(tone(dark['surface-container-lowest'])).toBeLessThan(tone(dark.background))
  })

  it('takes primary from a brand colour and leaves the greys alone', () => {
    const plain = generateScheme()
    const a = generateScheme({ seed: '#6750a4' })
    const b = generateScheme({ seed: '#00b96b' })
    expect(a.light.primary).not.toBe(b.light.primary)
    expect(Hct.fromInt(argbFromHex(a.dark.primary)).chroma).toBeGreaterThan(20)
    expect(a.light.surface).toBe(plain.light.surface)
    expect(a.dark['secondary-container']).toBe(plain.dark['secondary-container'])
  })

  it('keeps light status containers equally soft', () => {
    for (const theme of ['material', 'normal'] as const) {
      const { light } = generateScheme({ theme })
      for (const family of ['error', 'success', 'warning', 'info'] as const) {
        const { chroma } = Hct.fromInt(argbFromHex(light[`${family}-container`]))
        expect(chroma, `${theme} ${family}`).toBeLessThan(26)
      }
    }
  })

  it('applies per-role overrides last', () => {
    const scheme = generateScheme({
      overrides: {
        light: { primary: '#123456' },
      },
    })
    expect(scheme.light.primary).toBe('#123456')
    expect(scheme.dark.primary).not.toBe('#123456')
  })

  it('emits light-dark() pairs scoped to the theme', () => {
    const css = generateSchemeCss({ theme: 'normal', seed: '#ff5500' })
    expect(css).toMatch(/^\[data-mz-theme="normal"\] \{/)
    expect(css).toMatch(/--mz-color-primary: light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\);/)
  })

  it('collapses identical light and dark values', () => {
    const tokens = schemeToTokens(generateScheme())
    expect(tokens['--mz-color-scrim']).toBe('#000000')
  })
})

describe('committed token files', () => {
  it.each(['material', 'normal'] as const)('%s.colors.css matches the generator (run `pnpm gen:tokens`)', (theme) => {
    const file = resolve(__dirname, `../src/runtime/css/tokens/${theme}.colors.css`)
    expect(readFileSync(file, 'utf8')).toBe(defaultColorCss(theme))
  })
})
