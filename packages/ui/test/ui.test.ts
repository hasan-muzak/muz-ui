import { describe, expect, it } from 'vitest'
import { forwardUi } from '../src/runtime/utils/ui'

describe('forwardUi', () => {
  it('gives a child its parts under a prefix, the prefix itself as its root', () => {
    expect(forwardUi({
      root: 'a',
      rail: 'b',
      railItem: 'c',
      railItemIcon: 'd',
      list: 'e',
    }, 'rail'))
      .toEqual({ root: 'b', item: 'c', itemIcon: 'd' })
  })

  it('leaves keys that only start with the same letters', () => {
    expect(forwardUi({ railing: 'x' }, 'rail')).toBeUndefined()
  })

  it('is undefined when nothing is for the child', () => {
    expect(forwardUi(undefined, 'rail')).toBeUndefined()
    expect(forwardUi({ root: 'a' }, 'rail')).toBeUndefined()
  })

  it('passes through more than one level', () => {
    const rail = forwardUi({ railBadgeLabel: 'x' }, 'rail')
    expect(forwardUi(rail, 'badge')).toEqual({ label: 'x' })
  })
})
