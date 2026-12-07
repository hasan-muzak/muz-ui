import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { contributionGrid, createMuz, MContributionGraph } from '../src/runtime'
import { contributionBounds, contributionLevel, dayOf } from '../src/runtime/utils/contribution'

enableAutoUnmount(afterEach)

function withMuz(options = {}) {
  return {
    global: {
      plugins: [
        createMuz({ syncRoot: false, locale: 'en-US', ...options }),
      ],
    },
    attachTo: document.body,
  }
}

const options = {
  x: 'date',
  value: 'count',
  firstDay: 0,
  levels: 4,
}

describe('contribution grid', () => {
  it('reads days from text, times and dates, by the UTC day', () => {
    expect(dayOf('2026-12-07')).toBe('2026-12-07')
    expect(dayOf('2026-12-07T23:30:00+03:00')).toBe('2026-12-07')
    expect(dayOf(new Date('2026-12-07T00:00:00Z'))).toBe('2026-12-07')
    expect(dayOf('7 December')).toBeUndefined()
    expect(dayOf(42)).toBeUndefined()
  })

  it('shows a year up to the last day, in weeks from the first day of the week', () => {
    const grid = contributionGrid([
      { date: '2026-12-07', count: 3 },
    ], options)!
    expect(grid.to).toBe('2026-12-07')
    expect(grid.from).toBe('2025-12-08')
    // 8 December 2025 is a Monday: the first column has the Sunday before it, empty.
    expect(grid.cells[0]!.day).toBeUndefined()
    expect(grid.cells[grid.weeks]!.day!.date).toBe('2025-12-08')
    expect(grid.weeks).toBe(53)
    expect(grid.total).toBe(3)
    const last = grid.cells.find(cell => cell.day?.date === '2026-12-07')!
    // A Monday, in the last column.
    expect(last.weekday).toBe(1)
    expect(last.week).toBe(grid.weeks - 1)
    expect(last.day!.level).toBe(4)
    // Days after the last stay empty.
    expect(grid.cells.filter(cell => cell.day).length).toBe(365)
  })

  it('adds up rows of a day and starts weeks on Monday', () => {
    const grid = contributionGrid([
      { date: '2026-12-01', count: 1 },
      { date: '2026-12-01T09:00', count: 2 },
      { date: 'nonsense', count: 9 },
    ], {
      ...options,
      firstDay: 1,
      from: '2026-11-30',
      to: '2026-12-06',
    })!
    expect(grid.weeks).toBe(1)
    expect(grid.cells.every(cell => cell.day)).toBe(true)
    expect(grid.cells[1]!.day).toMatchObject({ date: '2026-12-01', value: 3 })
    expect(grid.cells[1]!.day!.rows).toHaveLength(2)
    expect(grid.total).toBe(3)
  })

  it('names a month where it begins, and the first only with room', () => {
    const grid = contributionGrid([], { ...options, from: '2026-01-25', to: '2026-03-31' })!
    expect(grid.months.map(month => month.date)).toEqual(['2026-02-01', '2026-03-01'])
    const wide = contributionGrid([], { ...options, from: '2026-01-01', to: '2026-03-31' })!
    expect(wide.months.map(month => month.date)).toEqual(['2026-01-01', '2026-02-01', '2026-03-01'])
  })

  it('gives each level about as many days, or takes the thresholds', () => {
    const bounds = contributionBounds([0, 0, 1, 2, 3, 4, 5, 6, 7, 8], 4)
    expect(bounds).toEqual([1, 3, 5, 7])
    expect([0, 1, 2, 3, 8, 100].map(value => contributionLevel(value, bounds))).toEqual([0, 1, 1, 2, 4, 4])
    expect(contributionBounds([0, 0], 4)).toEqual([1, 1, 1, 1])
    const grid = contributionGrid([
      { date: '2026-12-07', count: 6 },
    ], {
      ...options,
      thresholds: [10, 1, 5],
    })!
    expect(grid.bounds).toEqual([1, 5, 10])
    expect(grid.cells.find(cell => cell.day?.value === 6)!.day!.level).toBe(2)
  })

  it('has nothing to show without a last day', () => {
    expect(contributionGrid([], options)).toBeUndefined()
    expect(contributionGrid([], { ...options, from: '2026-12-08', to: '2026-12-07' })).toBeUndefined()
  })
})

const data = [
  { date: '2026-12-01', count: 1 },
  { date: '2026-12-03', count: 8 },
  { date: '2026-12-07', count: 3 },
]

describe('mContributionGraph', () => {
  it('draws the weeks, the months, the days of the week and the levels', () => {
    const wrapper = mount(MContributionGraph, {
      props: {
        data,
        from: '2026-11-01',
        to: '2026-12-07',
        ui: {
          tile: 'z-tile',
          xAxis: 'z-month',
          yAxis: 'z-weekday',
          legendTile: 'z-level',
        },
      },
      ...withMuz(),
    })
    // 1 November 2026 is a Sunday: six weeks to the Monday of 7 December.
    expect(wrapper.findAll('.z-tile')).toHaveLength(6 * 7)
    expect(wrapper.findAll('.z-month').map(month => month.text())).toEqual(['Nov', 'Dec'])
    expect(wrapper.findAll('.z-weekday').map(day => day.text())).toEqual(['', 'Mon', '', 'Wed', '', 'Fri', ''])
    expect(wrapper.findAll('.z-level')).toHaveLength(5)
    const heats = wrapper.findAll('.z-tile[data-heat]')
    expect(heats).toHaveLength(37)
    expect(wrapper.findAll('.z-tile.invisible')).toHaveLength(5)
    expect(wrapper.text()).toContain('Less')
    expect(wrapper.classes()).toContain('tone-success')
  })

  it('shows a summary, and an empty year without days', () => {
    const wrapper = mount(MContributionGraph, {
      props: { data },
      slots: {
        summary: ({ text, from }: { text: string, from: string }) => `${text} since ${from}`,
      },
      ...withMuz(),
    })
    expect(wrapper.text()).toContain('12 since 2025-12-08')
    const empty = mount(MContributionGraph, {
      props: { data: [] },
      ...withMuz(),
    })
    expect(empty.text()).toContain('No data')
    expect(empty.findAll('[aria-hidden="true"][class*="aspect-square"]')).toHaveLength(53 * 7)
    expect(empty.text()).not.toContain('Less')
  })

  it('walks the days with the keys, says each, and chooses one with Enter', async () => {
    const chosen: unknown[] = []
    const wrapper = mount(MContributionGraph, {
      props: {
        data,
        from: '2026-11-30',
        to: '2026-12-07',
        onSelect: (day: unknown) => chosen.push(day),
      },
      ...withMuz(),
    })
    const plot = wrapper.get('[role="slider"]')
    // The keys begin at the first tile, a Sunday before the first day: the nearest day takes it.
    await plot.trigger('keydown', { key: 'ArrowLeft' })
    expect(plot.attributes('aria-valuetext')).toContain('Nov 30, 2026')
    await plot.trigger('keydown', { key: 'ArrowDown' })
    expect(plot.attributes('aria-valuetext')).toBe('Tue, Dec 1, 2026: 1')
    await plot.trigger('keydown', { key: 'Enter' })
    expect(chosen).toEqual([
      expect.objectContaining({ date: '2026-12-01', value: 1 }),
    ])
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MContributionGraph, { data }),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    document.body.appendChild(container)
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
    container.remove()
  })
})
