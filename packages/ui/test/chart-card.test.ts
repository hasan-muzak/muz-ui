import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MChartCard } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const data = [
  { time: '2026-12-05T10:00:00Z', ok: 120, error: 2 },
  { time: '2026-12-05T11:00:00Z', ok: 300, error: null },
  { time: '2026-12-05T12:00:00Z', ok: 1_200, error: 4 },
]

function create(props = {}, slots = {}) {
  return mount(MChartCard, {
    props: {
      title: 'Requests over time',
      data,
      x: 'time',
      series: 'ok',
      disableAnimation: true,
      ...props,
    },
    slots,
    ...withMuz(),
  })
}
const legend = (wrapper: ReturnType<typeof create>) => wrapper.findAll('[aria-pressed]').map(item => item.text())

describe('mChartCard', () => {
  it('has the title as a heading and as the name of the chart', () => {
    const wrapper = create()
    expect(wrapper.find('h3').text()).toBe('Requests over time')
    expect(wrapper.find('[aria-label="Requests over time"]').exists()).toBe(true)
  })
  it('shows the total of each series in the legend, also of one', () => {
    expect(legend(create())).toEqual(['Ok1.62K'])
    const both = create({
      series: [
        'ok',
        { key: 'error', name: 'Errors' },
      ],
    })
    expect(legend(both)).toEqual(['Ok1.62K', 'Errors6'])
  })
  it('sums up as asked, or not at all', () => {
    expect(legend(create({ summary: 'last' }))).toEqual(['Ok1.2K'])
    expect(legend(create({
      summary: 'average',
      series: ['error'],
    }))).toEqual(['Error3'])
    expect(legend(create({
      summary: (values: number[]) => values.length,
    }))).toEqual(['Ok3'])
    expect(legend(create({ summary: false }))).toEqual(['Ok'])
    expect(legend(create({
      series: [
        { key: 'ok', value: 'many' },
      ],
    }))).toEqual(['Okmany'])
    expect(legend(create({
      format: (value: number) => `${value} req`,
    }))).toEqual(['Ok1620 req'])
  })
  it('has names only without values', () => {
    expect(legend(create({ data: [] }))).toEqual(['Ok'])
  })
  it('draws the chart that is asked for, with what only that one knows', () => {
    expect(create().find('svg path').exists()).toBe(true)
    const bars = create({
      chart: 'bar',
      series: ['ok', 'error'],
      stacked: true,
    })
    expect(bars.findAll('[style*="--mz-series"]').length).toBeGreaterThan(0)
    expect(bars.html()).not.toContain('curve=')
  })
  it('has its actions in the header, and a bar while loading', () => {
    const wrapper = create({ loading: true }, {
      actions: () => h('button', 'Group by'),
    })
    expect(wrapper.find('h3').element.parentElement!.parentElement!.textContent).toContain('Group by')
    expect(wrapper.find('[role=progressbar]').exists()).toBe(true)
  })
  it('begins the legend with the sum of all series, and has a tray when layered', () => {
    const wrapper = create({
      series: ['ok', 'error'],
      total: true,
      layout: 'layered',
      info: 'How it is counted',
    })
    const first = wrapper.find('ul[role=list] > li')
    expect(first.text()).toBe('Total 1.63K')
    expect(first.find('button').exists()).toBe(false)
    expect(wrapper.get('h3 button').attributes('aria-label')).toBe('About this')
  })
})
