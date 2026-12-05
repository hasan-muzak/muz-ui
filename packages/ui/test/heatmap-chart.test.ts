import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { heatmapGrid, heatmapScale, MHeatmapChart } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const data = [
  { day: 'Mon', hour: 9, value: 10 },
  { day: 'Mon', hour: 10, value: 20 },
  { day: 'Tue', hour: 9, value: 40 },
  { day: 'Tue', hour: 10, value: 0 },
  { day: 'Wed', hour: 9, value: 30 },
]

function create(props = {}, attrs = {}) {
  return mount(MHeatmapChart, {
    props: {
      data,
      x: 'hour',
      y: 'day',
      label: 'Requests',
      disableAnimation: true,
      ...props,
    },
    attrs,
    ...withMuz(),
  })
}
const tiles = (wrapper: ReturnType<typeof create>) => wrapper.findAll('[role=slider] > span')

describe('heatmapGrid', () => {
  it('places rows as tiles in the order they are first seen, and adds up the same tile', () => {
    const grid = heatmapGrid([
      ...data,
      { day: 'Mon', hour: 9, value: '5' },
    ], { x: 'hour', y: 'day', value: 'value' })
    expect(grid.columns).toEqual([9, 10])
    expect(grid.rows).toEqual(['Mon', 'Tue', 'Wed'])
    expect(grid.cells.map(cell => cell.value)).toEqual([15, 20, 40, 0, 30, null])
    expect(grid.cells[0]!.row).toBe(data[0])
  })

  it('keeps given columns and rows, in their order, and leaves out the others', () => {
    const grid = heatmapGrid(data, {
      x: 'hour',
      y: 'day',
      value: 'value',
      xValues: [10, 9, 11],
      yValues: ['Tue', 'Mon'],
    })
    expect(grid.cells.map(cell => cell.value)).toEqual([0, 40, null, 20, 10, null])
  })

  it('takes the same moment twice as one column', () => {
    const grid = heatmapGrid([
      {
        at: new Date(Date.UTC(2026, 0, 1)),
        y: 'a',
        value: 1,
      },
      {
        at: new Date(Date.UTC(2026, 0, 1)),
        y: 'a',
        value: 2,
      },
    ], { x: 'at', y: 'y', value: 'value' })
    expect(grid.columns).toHaveLength(1)
    expect(grid.cells[0]!.value).toBe(3)
  })
})

describe('heatmapScale', () => {
  it('goes from 0, or the smallest below it, to the largest', () => {
    const scale = heatmapScale([10, 20, 40])
    expect(scale(0).heat).toBe(0)
    expect(scale(10).heat).toBe(0.25)
    expect(scale(40).heat).toBe(1)
    expect(heatmapScale([-10, 30])(10).heat).toBe(0.5)
  })

  it('makes both sides of a center as far, and tells which side', () => {
    const scale = heatmapScale([-5, 20], { center: 0 })
    expect(scale(-5)).toEqual({ heat: 0.25, below: true })
    expect(scale(20)).toEqual({ heat: 1, below: false })
    expect(scale(0)).toEqual({ heat: 0, below: false })
  })

  it('rounds up to steps, and keeps 0 at 0', () => {
    const scale = heatmapScale([0, 100], { steps: 4 })
    expect([0, 1, 26, 50, 100].map(value => scale(value).heat)).toEqual([0, 0.25, 0.5, 0.5, 1])
  })

  it('clamps to a given min and max', () => {
    const scale = heatmapScale([0, 500], { min: 0, max: 100 })
    expect(scale(500).heat).toBe(1)
  })
})

describe('mHeatmapChart', () => {
  it('draws a tile for each column and row, and marks those without a value', () => {
    const wrapper = create()
    expect(tiles(wrapper)).toHaveLength(6)
    expect(tiles(wrapper).map(tile => tile.attributes('data-heat') !== undefined)).toEqual([true, true, true, true, true, false])
    expect(tiles(wrapper)[2]!.attributes('style')).toContain('--mz-heat: 1')
    expect(tiles(wrapper)[2]!.attributes('data-strong')).toBe('')
  })

  it('names the rows and columns', () => {
    const text = create({
      xFormat: (hour: number) => `${hour}h`,
    }).text()
    for (const name of ['Mon', 'Tue', 'Wed', '9h', '10h'])
      expect(text).toContain(name)
  })

  it('names every few when there are more than ticks', () => {
    const many = Array.from({ length: 24 }, (_, hour) => ({ day: 'Mon', hour, value: hour }))
    const names = create({ data: many, ticks: 6 }).findAll('[aria-hidden=true]').map(tick => tick.text()).filter(Boolean)
    expect(names).toContain('0')
    expect(names).toContain('4')
    expect(names).not.toContain('1')
  })

  it('writes values in the tiles', () => {
    const wrapper = create({
      showValues: true,
      data: [
        { day: 'Mon', hour: 9, value: 12_500 },
      ],
    })
    expect(tiles(wrapper)[0]!.text()).toBe('12.5K')
  })

  it('walks the tiles with the keys, row by row, and sends the one chosen', async () => {
    const wrapper = create()
    const plot = wrapper.get('[role=slider]')
    expect(plot.attributes('aria-valuenow')).toBe('0')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    await plot.trigger('keydown', { key: 'ArrowDown' })
    expect(plot.attributes('aria-valuenow')).toBe('3')
    expect(plot.attributes('aria-valuetext')).toBe('Tue · 10: 0')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    expect(plot.attributes('aria-valuenow')).toBe('3')
    await plot.trigger('keydown', { key: 'PageDown' })
    expect(plot.attributes('aria-valuenow')).toBe('5')
    await plot.trigger('keydown', { key: 'Home' })
    await plot.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ index: 4, x: 9, y: 'Wed', value: 30 })
  })

  it('goes from the other colour below a center', () => {
    const wrapper = create({
      data: [
        { day: 'Mon', hour: 9, value: -10 },
        { day: 'Mon', hour: 10, value: 10 },
      ],
      center: 0,
    })
    expect(tiles(wrapper)[0]!.classes().join(' ')).toContain('error')
    expect(tiles(wrapper)[1]!.classes().join(' ')).not.toContain('error')
  })

  it('stands in with faint tiles and the text when empty, and is an image', () => {
    const wrapper = create({ data: [], emptyText: 'No requests' })
    expect(wrapper.text()).toContain('No requests')
    expect(wrapper.find('[role=slider]').exists()).toBe(false)
    expect(wrapper.find('[role=img]').findAll('span').length).toBeGreaterThan(0)
    expect(create({ data: null, loading: true }).text()).not.toContain('No data')
  })
})
