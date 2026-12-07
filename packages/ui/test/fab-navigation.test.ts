import { describe, expect, it } from 'vitest'
import { listFab } from '../src/runtime/components/list/list.fab'
import { tabsFab } from '../src/runtime/components/tabs/tabs.fab'
import { treeFab } from '../src/runtime/components/tree/tree.fab'
import { navigationRecipes } from '../src/runtime/themes/fab/navigation'

describe('fab navigation recipes', () => {
  it('registers one pair per component, each recipe once', () => {
    expect(navigationRecipes).toHaveLength(13)
    expect(new Set(navigationRecipes.map(([material]) => material)).size).toBe(13)
  })

  it('gives list rows fabkit\'s 40px height and 15% hover wash', () => {
    const ui = listFab({ size: 'md' })
    expect(ui.action()).toContain('min-h-10')
    expect(ui.action()).not.toContain('min-h-11')
    expect(ui.row()).toContain('has-[>[data-mz-action]:hover]:bg-on-surface/15')
    expect(ui.row()).not.toContain('bg-row-hover')
  })

  it('gives tree rows fabkit\'s 32px height and secondary text', () => {
    const ui = treeFab({ size: 'md', virtual: true })
    expect(ui.row()).toContain('h-8')
    expect(ui.row()).not.toContain('h-11')
    expect(ui.row()).toContain('text-on-surface-variant')
  })

  it('turns tonal tabs into fabkit pills', () => {
    const ui = tabsFab({ variant: 'tonal', boxed: true, size: 'md' })
    expect(ui.tab()).toContain('rounded-full')
    expect(ui.tab()).toContain('h-10')
    expect(ui.list()).toContain('gap-4')
    expect(ui.indicator()).toContain('bg-inverse-surface')
  })
})
