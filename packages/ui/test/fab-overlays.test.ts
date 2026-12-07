import { describe, expect, it } from 'vitest'
import { overlaysRecipes } from '../src/runtime/themes/fab/overlays'

describe('fab overlays', () => {
  it('gives every overlay recipe the slots and variants of Material\'s', () => {
    expect(overlaysRecipes.length).toBe(10)
    for (const [material, recipe] of overlaysRecipes) {
      const m = material as { variantKeys: string[], (): Record<string, unknown> }
      const f = recipe as typeof m
      expect(new Set(f.variantKeys)).toEqual(new Set(m.variantKeys))
      expect(new Set(Object.keys(f()))).toEqual(new Set(Object.keys(m())))
    }
  })
})
