import { describe, expect, it } from 'vitest'
import { COMPONENTS, COMPOSABLES, ENTRY_COMPONENTS } from '../src/build/manifest'
import { generateAppCss, runtimeConfig, symbolFontFamilies } from '../src/build/options'
import * as runtime from '../src/runtime'
import * as code from '../src/runtime/code'
import * as editor from '../src/runtime/editor'
import { MuzResolver } from '../src/vite'

describe('auto-import manifest', () => {
  it('lists every exported component', () => {
    const exported = Object.keys(runtime).filter(name => /^M[A-Z]/.test(name)).map(name => name.slice(1)).sort()
    expect([...COMPONENTS].sort()).toEqual(exported)
  })

  it('lists every exported composable', () => {
    const exported = Object.keys(runtime).filter(name => /^use[A-Z]/.test(name)).sort()
    expect([...COMPOSABLES].sort()).toEqual(exported)
  })

  it('lists the components of the separate entries', () => {
    const exported = [
      ...Object.keys(code),
      ...Object.keys(editor),
    ].filter(name => /^M[A-Z]/.test(name)).map(name => name.slice(1))
    expect(Object.keys(ENTRY_COMPONENTS)).toEqual(exported)
    expect(MuzResolver().resolve('MCodeBlock')).toEqual({ name: 'MCodeBlock', from: '@badelellc/ui/code' })
    expect(MuzResolver().resolve('MJsonEditor')).toEqual({ name: 'MJsonEditor', from: '@badelellc/ui/editor' })
  })

  it('resolves prefixed names and leaves others alone', () => {
    const resolver = MuzResolver()
    expect(resolver.resolve('MButton')).toEqual({ name: 'MButton', from: '@badelellc/ui' })
    expect(resolver.resolve('MyThing')).toBeUndefined()
    expect(MuzResolver({ prefix: 'Ui' }).resolve('UiButton')).toEqual({ name: 'MButton', from: '@badelellc/ui' })
  })
})

describe('build options', () => {
  it('generates symbol font declarations and a brand scheme per theme', () => {
    const css = generateAppCss({
      theme: 'material',
      themes: ['normal'],
      color: '#0b57d0',
      icons: { style: 'rounded' },
    })
    expect(css).toContain('[data-mz-icon="rounded"]')
    expect(css).toContain('font-family: "Material Symbols Rounded"')
    expect(css).toContain('[data-mz-theme="material"] {')
    expect(css).toContain('[data-mz-theme="normal"] {')
  })

  it('emits no colour CSS without a brand colour', () => {
    expect(generateAppCss({})).not.toContain('--mz-color-')
  })

  it('configures one symbol font per style, blocking and without fallbacks', () => {
    const families = symbolFontFamilies({
      icons: {
        style: 'rounded',
        styles: ['sharp'],
      },
    })
    expect(families.map(family => family.name)).toEqual(['Material Symbols Rounded', 'Material Symbols Sharp'])
    expect(families[0]).toMatchObject({
      provider: 'googleicons',
      display: 'block',
      fallbacks: [],
      preload: true,
    })
    expect(families[1]?.preload).toBe(false)
    expect(families[0]?.providerOptions).toBeUndefined()
  })

  it('subsets symbol fonts only when names are listed, keeping internal icons', () => {
    const [family] = symbolFontFamilies({
      icons: {
        names: ['home', 'add'],
      },
    })
    expect(family?.providerOptions?.googleicons.experimental.glyphs).toEqual([
      'add',
      'check',
      'check_circle',
      'close',
      'compress',
      'content_copy',
      'error',
      'expand_more',
      'format_align_left',
      'home',
      'hourglass_top',
      'info',
      'warning',
    ])
  })

  it('passes only runtime settings to the app', () => {
    const config = runtimeConfig({
      theme: 'normal',
      prefix: 'U',
      color: '#fff',
      fonts: false,
      icons: {
        weight: 300,
        names: ['x'],
      },
    })
    expect(config).toEqual({
      theme: 'normal',
      icons: { weight: 300 },
    })
  })
})
