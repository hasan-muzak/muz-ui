import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MLogoCloud } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  {
    name: 'Acme',
    logo: '<svg viewBox="0 0 10 10"><rect width="10" height="10"/></svg>',
    link: { label: 'Read the story', href: '/acme' },
  },
  { name: 'Globex', logo: 'github' },
  { name: 'Initech', description: 'Shipped in a week.' },
]

describe('mLogoCloud', () => {
  it('draws logos as decoration and says each name', () => {
    const wrapper = mount(MLogoCloud, {
      props: { items, label: 'Trusted by' },
      ...withMuz(),
    })
    expect(wrapper.text()).toContain('Trusted by')
    const cells = wrapper.findAll('ul[role="list"] > li')
    expect(cells).toHaveLength(3)
    expect(cells[0]!.get('svg').attributes('aria-hidden')).toBe('true')
    expect(cells[0]!.get('.sr-only').text()).toBe('Acme')
    // A logo we ship by name.
    expect(cells[1]!.find('svg').exists()).toBe(true)
    // Without a logo the name is written out.
    expect(cells[2]!.text()).toBe('Initech')
    expect(cells[0]!.get('a').attributes('aria-label')).toBe('Acme: Read the story')
  })

  it('is grey until the pointer is on a logo, unless asked otherwise', () => {
    const grey = mount(MLogoCloud, {
      props: { items },
      ...withMuz(),
    })
    expect(grey.html()).toContain('grayscale')
    const colour = mount(MLogoCloud, {
      props: { items, monochrome: false },
      ...withMuz(),
    })
    expect(colour.html()).not.toContain(' grayscale ')
  })

  it('deals the logos among the rows of a marquee, every other one the other way', () => {
    const wrapper = mount(MLogoCloud, {
      props: { items, marquee: true, rows: 2 },
      ...withMuz(),
    })
    const rows = wrapper.findAll('[data-mz-marquee]')
    expect(rows).toHaveLength(2)
    expect(rows[1]!.html()).toContain('[animation-direction:reverse]')
    // Two copies of the first row's two logos, the second hidden.
    expect(rows[0]!.findAll('[role="listitem"]')).toHaveLength(4)
  })

  it('stands still with animations off', () => {
    const wrapper = mount(MLogoCloud, {
      props: { items, marquee: true, disableAnimation: true },
      ...withMuz(),
    })
    expect(wrapper.get('[data-mz-marquee]').attributes('data-still')).toBe('')
    expect(wrapper.findAll('[role="listitem"]')).toHaveLength(3)
  })

  it('shows names and lines of case studies in list', () => {
    const wrapper = mount(MLogoCloud, {
      props: { items, layout: 'list' },
      ...withMuz(),
    })
    expect(wrapper.findAll('li')[2]!.text()).toContain('Shipped in a week.')
  })

  it('renders on the server, the marquee too', async () => {
    expect(await ssr(MLogoCloud, { items, marquee: true })).toContain('animate-marquee-x')
    expect(await ssr(MLogoCloud, { items, layout: 'grid' })).toContain('Initech')
  })
})
