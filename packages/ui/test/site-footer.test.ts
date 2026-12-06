import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MSiteFooter } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const props = {
  brand: 'Acme',
  description: 'For teams that ship.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Careers', href: 'https://example.com/jobs', external: true },
      ],
    },
  ],
  social: [
    { platform: 'github', href: 'https://example.com/gh' },
    { platform: 'youtube', href: 'https://example.com/yt' },
  ],
  legal: [
    { label: 'Terms', href: '/terms' },
  ],
  copyright: '© 2026 Acme, Inc.',
}

describe('mSiteFooter', () => {
  it('is a footer with the brand, columns of links, profiles and the legal row', () => {
    const wrapper = mount(MSiteFooter, {
      props,
      ...withMuz(),
    })
    const footer = wrapper.get('footer')
    expect(footer.get('a[href="/"]').text()).toBe('Acme')
    expect(footer.get('nav').text()).toContain('Product')
    expect(footer.get('a[href="https://example.com/jobs"]').attributes('rel')).toBe('noopener noreferrer')
    expect(footer.get('a[aria-label="GitHub"]').find('svg').exists()).toBe(true)
    expect(footer.get('a[aria-label="YouTube"]').find('svg').exists()).toBe(true)
    expect(footer.text()).toContain('© 2026 Acme, Inc.')
  })

  it('says how the systems are in a pill with a dot of the state', () => {
    const wrapper = mount(MSiteFooter, {
      props: {
        ...props,
        status: { state: 'degraded', href: 'https://status.example.com' },
      },
      ...withMuz(),
    })
    const pill = wrapper.get('[data-state="degraded"]')
    expect(pill.element.tagName).toBe('A')
    expect(pill.text()).toBe('Some systems are slow')
    expect(pill.classes()).toContain('tone-warning')
  })

  it('puts the links of every column in one row outside columns', () => {
    const wrapper = mount(MSiteFooter, {
      props: { ...props, layout: 'simple' },
      ...withMuz(),
    })
    expect(wrapper.get('nav').text()).not.toContain('Product')
    expect(wrapper.get('nav').findAll('li')).toHaveLength(2)
  })

  it('switches the scheme with three buttons', async () => {
    const wrapper = mount(MSiteFooter, {
      props: { ...props, schemeSwitch: true },
      ...withMuz(),
    })
    const group = wrapper.get('[role="group"][aria-label="Colour scheme"]')
    const buttons = group.findAll('button')
    expect(buttons.map(b => b.attributes('aria-label'))).toEqual(['Light', 'System', 'Dark'])
    await buttons[2]!.trigger('click')
    expect(buttons[2]!.attributes('aria-pressed')).toBe('true')
  })

  it('writes the brand in giant letters, hidden from screen readers', () => {
    const wrapper = mount(MSiteFooter, {
      props: { ...props, wordmark: true },
      ...withMuz(),
    })
    const mark = wrapper.findAll('footer > [aria-hidden="true"]').at(-1)!
    expect(mark.text()).toBe('Acme')
  })

  it('renders on the server in every layout and look', async () => {
    for (const layout of ['columns', 'simple', 'centered']) {
      for (const look of [
        'lined',
        'plain',
        'cards',
        'contrast',
        'soft',
      ]) {
        expect(await ssr(MSiteFooter, {
          ...props,
          layout,
          look,
          newsletter: true,
          schemeSwitch: true,
          wordmark: true,
        })).toContain('Pricing')
      }
    }
  })
})
