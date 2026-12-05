import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { cohortHeat, cohortMeans, cohortShown, MCohortTable } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const rows = [
  {
    label: 'Week 1',
    size: 1_000,
    values: [1_000, 400, 200],
  },
  {
    label: 'Week 2',
    size: 3_000,
    values: [3_000, 900],
  },
  {
    label: 'Week 3',
    size: 500,
    values: [500],
  },
]

function create(props = {}, attrs = {}, slots = {}) {
  return mount(MCohortTable, {
    props: {
      rows,
      periods: ['Day 0', 'Day 1', 'Day 7'],
      relative: 'size',
      label: 'Retention',
      disableAnimation: true,
      ...props,
    },
    attrs,
    slots,
    ...withMuz(),
  })
}
const tiles = (wrapper: ReturnType<typeof create>) => wrapper.findAll('tbody tr').map(row => row.findAll('[data-mz-cohort-cell]').map(cell => cell.text()))

describe('cohort helpers', () => {
  it('shows values as they are, or as a share of the size or the first value', () => {
    expect(cohortShown({
      label: '',
      size: 200,
      values: [200, 50, null],
    }, 'size')).toEqual([1, 0.25, null])
    expect(cohortShown({
      label: '',
      values: [80, 20],
    }, 'first')).toEqual([1, 0.25])
    expect(cohortShown({
      label: '',
      values: [80, 20],
    }, false)).toEqual([80, 20])
    // No size: no share.
    expect(cohortShown({
      label: '',
      values: [80],
    }, 'size')).toEqual([null])
  })
  it('weighs the mean by size when all cohorts have one', () => {
    expect(cohortMeans([
      [1, 0.4],
      [1, 0.3],
    ], [1_000, 3_000], 2)).toEqual([1, 0.325])
    expect(cohortMeans([
      [1, 0.4],
      [1, 0.3],
    ], [1_000, undefined], 2)[1]).toBeCloseTo(0.35)
    expect(cohortMeans([
      [1],
      [1],
    ], [1, 1], 3)).toEqual([1, null, null])
  })
  it('compares all values, or those of a period', () => {
    expect(cohortHeat([
      [1, 0.4],
      [1, 0.3],
    ], 'table', 2)).toEqual([
      [1, 0.1429],
      [1, 0],
    ])
    expect(cohortHeat([
      [1, 0.4],
      [1, 0.3],
    ], 'period', 2)).toEqual([
      [1, 1],
      [1, 0],
    ])
  })
})

describe('mCohortTable', () => {
  it('ends young cohorts early and writes shares', () => {
    const wrapper = create()
    expect(tiles(wrapper)).toEqual([
      ['100.0%', '40.0%', '20.0%'],
      ['100.0%', '30.0%'],
      ['100.0%'],
    ])
    expect(wrapper.findAll('thead tr')[1]!.text()).toContain('4,500')
    expect(wrapper.findAll('thead tr')[1]!.text()).toContain('32.5%')
  })
  it('leaves out the size column and the means when asked', () => {
    const wrapper = create({
      rows: rows.map(({ size: _, ...row }) => row),
      relative: 'first',
      summary: false,
    })
    expect(wrapper.findAll('thead tr')).toHaveLength(1)
    expect(wrapper.findAll('thead th')).toHaveLength(4)
  })
  it('gives the cell slot the value, the share and the place', () => {
    const wrapper = create({}, {}, {
      cell: (cell: { text: string, value: number, period: { label: string } }) => h('span', `${cell.text}|${cell.value}|${cell.period.label}`),
    })
    expect(tiles(wrapper)[0]![1]).toBe('40.0%|400|Day 1')
  })
  it('moves with the keys, stays in a young cohort, and chooses with Enter', async () => {
    const picked: string[] = []
    const wrapper = create({}, {
      onSelect: (cell: { text: string }) => picked.push(cell.text),
    }, {})
    document.body.append(wrapper.element)
    const first = wrapper.get('[tabindex="0"]')
    await first.trigger('keydown', { key: 'End' })
    await wrapper.vm.$nextTick()
    const end = wrapper.get('[data-row="0"][data-column="2"]')
    await end.trigger('keydown', { key: 'ArrowDown' })
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[tabindex="0"]').attributes('data-column')).toBe('1')
    await wrapper.get('[tabindex="0"]').trigger('keydown', { key: 'Enter' })
    expect(picked).toEqual(['30.0%'])
  })
  it('marks the row and the period that are pointed at', async () => {
    const wrapper = create()
    await wrapper.get('[data-row="1"][data-column="1"]').trigger('pointerover')
    expect(wrapper.get('[data-row="1"][data-column="1"]').attributes('data-active')).toBe('')
    expect(wrapper.findAll('thead tr')[0]!.findAll('th')[3]!.attributes('data-active')).toBe('')
    expect(wrapper.findAll('tbody th')[1]!.attributes('data-active')).toBe('')
  })
  it('has a triangle of skeletons while loading without rows', () => {
    const wrapper = create({ rows: [], loading: true, placeholderRows: 3 })
    expect(wrapper.findAll('tbody tr').map(row => row.findAll('td [class*="skeleton"], td > *').length)).toEqual([3, 2, 1])
    const empty = create({ rows: [], placeholderRows: 2 })
    expect(empty.text()).toContain('No data')
    expect(empty.findAll('tbody tr')).toHaveLength(2)
  })
})
