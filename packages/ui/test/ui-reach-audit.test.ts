import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { MBarList, MCard, MLineChart, MRadarChart } from '../src/runtime'
import { withMuz } from './overlay-utils'

const radar = [
  { skill: 'A', now: 1 },
  { skill: 'B', now: 2 },
  { skill: 'C', now: 3 },
]

describe('ui: the parts the audit added', () => {
  it('card: the glyphs of its icon and its info button', () => {
    const wrapper = mount(MCard, {
      props: {
        title: 'T',
        icon: 'home',
        info: 'What it is',
        ui: { iconSymbol: 'z-icon', infoSymbol: 'z-info' },
      },
      ...withMuz(),
    })
    expect(wrapper.find('.z-icon').attributes('data-mz-icon')).toBeDefined()
    expect(wrapper.find('button .z-info').exists()).toBe(true)
  })

  it('card: the ripple of a card that is a link', () => {
    const wrapper = mount(MCard, {
      props: {
        title: 'T',
        href: '#',
        ui: { coverRipple: 'z-ripple', coverRippleWave: 'z-wave' },
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('.z-ripple')).toHaveLength(1)
    expect(wrapper.find('.z-ripple .z-wave').exists()).toBe(true)
  })

  it('radar: filled by default, lines only with ui.line', () => {
    const filled = mount(MRadarChart, {
      props: {
        label: 'R',
        data: radar,
        x: 'skill',
        series: 'now',
      },
      ...withMuz(),
    })
    const lines = mount(MRadarChart, {
      props: {
        label: 'R',
        data: radar,
        x: 'skill',
        series: 'now',
        ui: { line: 'fill-none' },
      },
      ...withMuz(),
    })
    const fillOf = (w: typeof filled) => w.findAll('path, polygon').flatMap(node => node.classes()).filter(cls => cls.startsWith('fill-'))
    expect(fillOf(filled)).toContain('fill-(--mz-series)/12')
    expect(fillOf(lines)).toContain('fill-none')
    expect(fillOf(lines)).not.toContain('fill-(--mz-series)/12')
  })

  it('chart legend: the ripples of its entries', () => {
    const wrapper = mount(MLineChart, {
      props: {
        label: 'L',
        data: [
          { t: 1, a: 1, b: 2 },
          { t: 2, a: 2, b: 3 },
        ],
        x: 't',
        series: ['a', 'b'],
        legend: true,
        ui: { legendRipple: 'z-ripple' },
      } as never,
      ...withMuz(),
    })
    expect(wrapper.findAll('.z-ripple').length).toBe(2)
  })

  it('bar list: the ripple of a row that can be pressed', () => {
    const wrapper = mount(MBarList, {
      props: {
        items: [
          { label: 'A', value: 1, href: '#' },
        ],
        ui: { rowRipple: 'z-ripple' },
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('.z-ripple')).toHaveLength(1)
  })
})
