import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MAreaChart, MBarChart, MCardGroup, metricChange, MLineChart, MMetric } from '../src/runtime'
import { ghostLine } from '../src/runtime/utils/chart'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

function create(props = {}) {
  return mount(MMetric, {
    props: { title: 'Requests', disableAnimation: true, ...props },
    ...withMuz(),
  })
}

describe('change of a metric', () => {
  it('is good or bad by which way is better', () => {
    expect(metricChange(120, 100, { mode: 'percent', better: 'higher' })).toEqual({ direction: 'up', amount: 0.2, tone: 'good' })
    expect(metricChange(120, 100, { mode: 'percent', better: 'lower' })?.tone).toBe('bad')
    expect(metricChange(80, 100, { mode: 'difference', better: 'none' })).toEqual({ direction: 'down', amount: 20, tone: 'neutral' })
  })
  it('has no percent of nothing, and says nothing about nothing', () => {
    expect(metricChange(5, 0, { mode: 'percent', better: 'higher' })).toBeUndefined()
    expect(metricChange(5, 0, { mode: 'difference', better: 'higher' })?.amount).toBe(5)
    expect(metricChange(0, 0, { mode: 'percent', better: 'higher' })).toBeUndefined()
    expect(metricChange('5', 4, { mode: 'percent', better: 'higher' })).toBeUndefined()
  })
})

describe('mMetric', () => {
  it('writes the value short, with how it changed', () => {
    const wrapper = create({ value: 1012, previous: 1681 })
    expect(wrapper.find('h3').text()).toBe('Requests')
    expect(wrapper.text()).toContain('1.01K')
    expect(wrapper.text()).toContain('39.8%')
    expect(wrapper.text()).toContain('Before: 1.68K')
    expect(wrapper.find('[aria-label=Down]').exists()).toBe(true)
    expect(wrapper.html()).toContain('text-error')
  })
  it('writes as asked, with a unit, a limit and a description', () => {
    const wrapper = create({
      value: 412,
      max: 500,
      unit: 'min',
      format: (value: number) => `${value}`,
      description: 'This month',
    })
    expect(wrapper.text()).toContain('412min')
    expect(wrapper.text()).toContain('/ 500')
    expect(wrapper.text()).toContain('This month')
    expect(wrapper.get('[role=progressbar]').attributes()).toMatchObject({ 'aria-valuenow': '412', 'aria-valuemax': '500' })
    expect(wrapper.html()).toContain('tone-warning')
  })
  it('has a dash without a value, which is read as no data', () => {
    const wrapper = create({ value: null })
    expect(wrapper.get('[aria-hidden=true]').text()).toBe('-')
    expect(wrapper.get('.sr-only').text()).toBe('No data')
    expect(wrapper.text()).not.toContain('—')
  })
  it('draws a chart without a tooltip, or says that there is nothing', () => {
    const drawn = create({
      value: 3,
      trend: [1, 2, 3],
    })
    expect(drawn.find('figure').exists()).toBe(true)
    expect(drawn.find('figure [role=slider]').exists()).toBe(false)
    expect(drawn.text()).not.toContain('No data')
    expect(create({ value: 0, trend: [] }).text()).toContain('No data')
    expect(create({ value: 3 }).find('figure').exists()).toBe(false)
  })
  it('loads with a skeleton in place of the numbers, or a bar above them', () => {
    const skeleton = create({
      value: 5,
      previous: 4,
      trend: [1, 2],
      loading: true,
    })
    expect(skeleton.text()).not.toContain('5')
    expect(skeleton.findAll('[aria-busy=true]').length).toBeGreaterThan(0)
    expect(skeleton.find('[role=progressbar]').exists()).toBe(false)
    const progress = create({
      value: 5,
      previous: 4,
      loading: true,
      loader: 'progress',
    })
    expect(progress.text()).toContain('5')
    expect(progress.find('[role=progressbar]').exists()).toBe(true)
  })
  it('explains itself in a tooltip', () => {
    expect(create({ info: 'How it is counted' }).get('button').attributes('aria-label')).toBe('About this')
  })
})

describe('line of a chart without values', () => {
  it('is its own for each chart, and the same each time', () => {
    expect(ghostLine('a')).toBe(ghostLine('a'))
    expect(ghostLine('a')).not.toBe(ghostLine('b'))
    expect(ghostLine('a')).toMatch(/^M0 [\d.]+(L[\d.]+ [\d.]+){35}$/)
  })
})

describe('mCardGroup columns', () => {
  it('has as many as the width below, by screen width', () => {
    const wrapper = mount(MCardGroup, {
      props: {
        columns: { sm: 2, lg: 4 },
      },
      slots: {
        default: () => h('div'),
      },
      ...withMuz(),
    })
    const style = wrapper.attributes('style')
    expect(style).toContain('--mz-columns-base: 1')
    expect(style).toContain('--mz-columns-md: 2')
    expect(style).toContain('--mz-columns-2xl: 4')
    expect(style).not.toContain('grid-template-columns')
    expect(wrapper.classes()).toContain('lg:[--mz-columns:var(--mz-columns-lg)]')
  })
})

describe('sparkline of a metric', () => {
  const trend = [3, 5, 4, 8, 6]
  it('hands the line settings to the chart', () => {
    const chart = create({
      trend,
      lineWidth: 3,
      curve: 'linear',
      fill: 'solid',
      points: true,
      chartMin: 'auto',
    }).findComponent(MAreaChart)
    expect(chart.props()).toMatchObject({
      lineWidth: 3,
      curve: 'linear',
      fill: 'solid',
      points: true,
      min: 'auto',
      sparkline: true,
    })
  })
  it('breaks the line with dashed', () => {
    const chart = create({ trend, chart: 'line', dashed: true }).findComponent(MLineChart)
    expect(chart.props('series')).toEqual([
      expect.objectContaining({ dashed: true }),
    ])
  })
  it('gives bars only what bars take', () => {
    const chart = create({
      trend,
      chart: 'bar',
      barWidth: 6,
      barRadius: 'full',
      lineWidth: 3,
    }).findComponent(MBarChart)
    expect(chart.props()).toMatchObject({ barWidth: 6, radius: 'full' })
    expect(chart.attributes('linewidth')).toBeUndefined()
  })
})
