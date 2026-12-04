import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { colorSchemeScript, createMuz } from '../src/runtime'

function run(script: string): void {
  // eslint-disable-next-line no-new-func
  new Function(script)()
}

afterEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
  for (const name of document.documentElement.getAttributeNames())
    document.documentElement.removeAttribute(name)
})

describe('colorSchemeScript', () => {
  it('applies the stored choice before anything renders', () => {
    localStorage.setItem('mz-color-scheme', 'dark')
    run(colorSchemeScript())
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('falls back to the configured default', () => {
    run(colorSchemeScript({ scheme: 'dark' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('honours a custom storage key', () => {
    localStorage.setItem('app-scheme', 'light')
    run(colorSchemeScript({ storageKey: 'app-scheme', scheme: 'dark' }))
    expect(document.documentElement.classList.contains('light')).toBe(true)
  })

  it('resolves auto from the OS preference', () => {
    run(colorSchemeScript())
    expect(document.documentElement.className).toMatch(/^(light|dark)$/)
  })
})

describe('createMuz', () => {
  it('keeps theme, shape and token overrides on <html>', async () => {
    const muz = createMuz({
      theme: 'normal',
      tokens: { 'color-primary': '#ff0000' },
      icons: { weight: 300 },
    })
    const root = document.documentElement
    expect(root.getAttribute('data-mz-theme')).toBe('normal')
    expect(root.getAttribute('data-mz-shape')).toBe('rounded')
    expect(root.style.getPropertyValue('--mz-color-primary')).toBe('#ff0000')
    expect(root.style.getPropertyValue('--mz-icon-weight')).toBe('300')

    muz.config.shape = 'sharp'
    muz.config.tokens = {}
    await nextTick()
    expect(root.getAttribute('data-mz-shape')).toBe('sharp')
    expect(root.style.getPropertyValue('--mz-color-primary')).toBe('')
    muz.dispose()
  })

  it('persists and toggles the colour scheme through VueUse', async () => {
    const muz = createMuz({ scheme: 'light' })
    expect(muz.scheme.resolved.value).toBe('light')
    muz.scheme.toggle()
    await nextTick()
    expect(muz.scheme.resolved.value).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('mz-color-scheme')).toBe('dark')
    muz.dispose()
  })

  it('picks the ripple that suits the theme unless one is set', () => {
    const material = createMuz({ syncRoot: false })
    const normal = createMuz({ syncRoot: false, theme: 'normal' })
    const custom = createMuz({ syncRoot: false, theme: 'normal', ripple: 'sweep' })
    expect(material.context.ripple.value).toBe('wave')
    expect(normal.context.ripple.value).toBe('none')
    expect(custom.context.ripple.value).toBe('sweep')
    for (const muz of [material, normal, custom])
      muz.dispose()
  })
})
