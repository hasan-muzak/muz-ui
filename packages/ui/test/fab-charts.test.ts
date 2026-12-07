import { describe, expect, it } from 'vitest'
import { chartsRecipes } from '../src/runtime/themes/fab/charts'

describe('fab chart recipes', () => {
  it('keep the slots and variants of the Material recipe they replace', () => {
    expect(chartsRecipes.length).toBe(10)
    for (const [material, recipe] of chartsRecipes) {
      const m = material as { variantKeys: string[], (): Record<string, unknown> }
      const f = recipe as typeof m
      expect(new Set(f.variantKeys)).toEqual(new Set(m.variantKeys))
      expect(new Set(Object.keys(f()))).toEqual(new Set(Object.keys(m())))
    }
  })
})
