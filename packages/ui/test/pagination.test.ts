import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MPagination, pageCount, pageItems } from '../src/runtime'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe('pages with a button', () => {
  it('are all of them when there are few', () => {
    expect(pageItems(1, 1)).toEqual([1])
    expect(pageItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })
  it('are always as many, with gaps for the rest', () => {
    expect(pageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'gap-end', 20])
    expect(pageItems(4, 20)).toEqual([1, 2, 3, 4, 5, 'gap-end', 20])
    expect(pageItems(10, 20)).toEqual([
      1,
      'gap-start',
      9,
      10,
      11,
      'gap-end',
      20,
    ])
    expect(pageItems(20, 20)).toEqual([1, 'gap-start', 16, 17, 18, 19, 20])
    expect(pageItems(10, 20, 2)).toEqual([
      1,
      'gap-start',
      8,
      9,
      10,
      11,
      12,
      'gap-end',
      20,
    ])
  })
  it('are counted from the size, and never none', () => {
    expect(pageCount(248, 10)).toBe(25)
    expect(pageCount(0, 10)).toBe(1)
    expect(pageCount(undefined, 10)).toBe(1)
  })
})

describe('mPagination', () => {
  const create = (props = {}) => mount(MPagination, {
    props: { total: 248, disableAnimation: true, ...props },
    ...withMuz(),
  })
  const button = (wrapper: ReturnType<typeof create>, name: string) => wrapper.get(`button[aria-label="${name}"]`)

  it('says which things are on the page, in the language', () => {
    expect(create({ page: 3 }).text()).toContain('21-30 of 248')
    expect(create({ total: 1248, page: 2, pageSize: 1000 }).text()).toContain('1,001-1,248 of 1,248')
    expect(create({ total: 0 }).text()).toContain('0 of 0')
    expect(create({
      infoText: ({ from, to }: { from: string, to: string }) => `${from} to ${to}`,
    }).text()).toContain('1 to 10')
  })
  it('marks the current page and goes to another', async () => {
    const wrapper = create({ page: 3 })
    expect(button(wrapper, 'Page 3').attributes('aria-current')).toBe('page')
    await button(wrapper, 'Page 4').trigger('click')
    await button(wrapper, 'Next page').trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([
      [4],
      [5],
    ])
  })
  it('cannot go past the ends', () => {
    const wrapper = create({ edges: true })
    expect(button(wrapper, 'Previous page').attributes()).toHaveProperty('disabled')
    expect(button(wrapper, 'First page').attributes()).toHaveProperty('disabled')
    expect(create({ page: 25 }).get('button[aria-label="Next page"]').attributes()).toHaveProperty('disabled')
  })
  it('keeps the first thing on the page when the size changes', async () => {
    const wrapper = create({
      page: 5,
      pageSizes: [10, 25],
    })
    ;(wrapper.vm as any).$.setupState.changeSize(25)
    expect(wrapper.emitted('update:pageSize')).toEqual([
      [25],
    ])
    // Thing 41 is on page 2 of 25 each.
    expect(wrapper.emitted('update:page')).toEqual([
      [2],
    ])
  })
  it('can be the arrows only', () => {
    const wrapper = create({ numbers: false })
    expect(wrapper.findAll('button')).toHaveLength(2)
  })
})
