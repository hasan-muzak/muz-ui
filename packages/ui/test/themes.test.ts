import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { createMuz, MButton, MCheckbox, MKbd, MProvider, MTextField } from '../src/runtime'
import { fabTheme } from '../src/runtime/themes/fab'
import { baseTheme, defineTheme, isThemeRegistered, registerTheme, resolveRecipe, themeRecipe, themeRipple } from '../src/runtime/utils/themes'

const COMPONENTS = join(import.meta.dirname, '../src/runtime/components')

describe('theme registry', () => {
  const material = { name: 'material' }
  const normal = { name: 'normal' }
  const own = { name: 'own' }
  const recipes = { material, normal }

  it('gives the built-in themes their own recipe', () => {
    expect(resolveRecipe(recipes, 'material')).toBe(material)
    expect(resolveRecipe(recipes, 'normal')).toBe(normal)
  })

  it('gives an add-on its recipe, and the base theme\'s where it has none', () => {
    registerTheme(defineTheme({
      name: 'test-own',
      extends: 'normal',
      recipes: [
        themeRecipe(material, own),
      ],
    }))
    registerTheme(defineTheme({ name: 'test-base', extends: 'material', recipes: [] }))
    expect(resolveRecipe(recipes, 'test-own')).toBe(own)
    const other = { name: 'other' }
    expect(resolveRecipe({ material: other, normal }, 'test-own')).toBe(normal)
    expect(resolveRecipe(recipes, 'test-base')).toBe(material)
    expect(baseTheme('test-own')).toBe('normal')
  })

  it('treats a theme nobody registered as Material', () => {
    expect(isThemeRegistered('nobody')).toBe(false)
    expect(resolveRecipe(recipes, 'nobody')).toBe(material)
    expect(baseTheme('nobody')).toBe('material')
    expect(themeRipple('nobody')).toBe('wave')
  })

  it('takes the ripple of the add-on, or of its base theme', () => {
    registerTheme(defineTheme({
      name: 'test-ripple',
      extends: 'material',
      ripple: 'none',
      recipes: [],
    }))
    expect(themeRipple('test-ripple')).toBe('none')
    expect(themeRipple('test-base')).toBe('wave')
  })

  it('refuses to replace a built-in theme', () => {
    expect(() => registerTheme(defineTheme({ name: 'normal', extends: 'material', recipes: [] }))).toThrow()
  })
})

describe('fab theme', () => {
  const withFab = (options = {}) => ({
    global: {
      plugins: [
        createMuz({
          syncRoot: false,
          theme: 'fab',
          addons: [fabTheme],
          ...options,
        }),
      ],
    },
  })

  it('is registered by createMuz', () => {
    mount(MKbd, withFab())
    expect(isThemeRegistered('fab')).toBe(true)
    expect(baseTheme('fab')).toBe('normal')
  })

  it('styles a button with its own recipe', () => {
    const fab = mount(MButton, withFab()).classes()
    const normal = mount(MButton, withFab({ theme: 'normal' })).classes()
    expect(fab).toContain('tracking-[0.02em]')
    expect(fab).toContain('h-10')
    expect(normal).not.toContain('tracking-[0.02em]')
  })

  it('styles a text field and a checkbox with its own recipes', () => {
    expect(mount(MTextField, withFab()).html()).toContain('bg-on-surface/5')
    expect(mount(MCheckbox, withFab()).html()).toContain('rounded-xs')
  })

  it('falls back to Normal for a component it has not restyled', () => {
    const fab = mount(MKbd, {
      props: {
        keys: ['K'],
      },
      ...withFab(),
    }).html()
    const normal = mount(MKbd, {
      props: {
        keys: ['K'],
      },
      ...withFab({ theme: 'normal' }),
    }).html()
    expect(fab).toBe(normal)
  })

  it('has no ripple, and behaves as Normal where themes differ', () => {
    const wrapper = mount(MProvider, {
      props: { theme: 'fab' },
      slots: {
        default: () => h(MTextField, { label: 'Name' }),
      },
      ...withFab({ theme: 'material' }),
    })
    expect(wrapper.attributes('data-mz-theme')).toBe('fab')
    // Normal puts the label above the field, Material floats it.
    expect(wrapper.html()).not.toContain('--mz-field-up')
  })

  it('has a recipe for each restyled component with the slots and variants of Material\'s', () => {
    const files = readdirSync(COMPONENTS, { recursive: true }).map(String).filter(file => file.endsWith('.fab.ts'))
    // A file may hold more than one recipe (a component and its group), and each is registered.
    expect(fabTheme.recipes.length).toBeGreaterThanOrEqual(files.length)
    for (const [material, recipe] of fabTheme.recipes) {
      const m = material as { variantKeys: string[], (): Record<string, unknown> }
      const f = recipe as typeof m
      expect(Array.isArray(m.variantKeys)).toBe(true)
      expect(new Set(f.variantKeys)).toEqual(new Set(m.variantKeys))
      expect(new Set(Object.keys(f()))).toEqual(new Set(Object.keys(m())))
    }
  })
})

describe('add-on theme entries', () => {
  it('each named add-on has its entry, its CSS and an export', async () => {
    const { THEME_ADDONS } = await import('../src/build/manifest')
    const pkg = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'))
    for (const [name, exported] of Object.entries(THEME_ADDONS)) {
      const entry = await import(`../src/runtime/themes/${name}/index.ts`)
      expect(entry[exported]?.name).toBe(name)
      expect(existsSync(join(import.meta.dirname, `../src/runtime/themes/${name}/${name}.css`))).toBe(true)
      expect(pkg.exports[`./themes/${name}`]).toBeDefined()
      expect(pkg.exports[`./themes/${name}.css`]).toBe(`./dist/runtime/themes/${name}/${name}.css`)
    }
  })
})
