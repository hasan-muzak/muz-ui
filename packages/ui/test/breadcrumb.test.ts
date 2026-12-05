import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MBreadcrumb, MDivider, MSkeleton } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const WAY = [
  'Home',
  'Projects',
  '2026',
  'Design',
  'Logos',
].map(label => ({ label, href: `/${label}` }))

describe('mBreadcrumb', () => {
  it('links all pages but the current one', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = mount(MBreadcrumb, {
        ...withMuz({ theme }),
        props: { items: WAY },
      })
      expect(wrapper.element.tagName).toBe('NAV')
      expect(wrapper.findAll('a').map(link => link.attributes('href'))).toEqual([
        '/Home',
        '/Projects',
        '/2026',
        '/Design',
      ])
      expect(wrapper.find('[aria-current=page]').text()).toBe('Logos')
      expect(wrapper.findAll('li')).toHaveLength(5)
    }
  })

  it('goes through the router', () => {
    const { global, ...rest } = withMuz()
    const RouterLink = {
      props: ['to'],
      render(this: any) { return h('a', { href: `/app${this.to}` }, this.$slots.default()) },
    }
    const wrapper = mount(MBreadcrumb, {
      ...rest,
      global: {
        ...global,
        components: { RouterLink },
      },
      props: {
        items: [
          { label: 'A', to: '/a' },
          { label: 'B', to: '/b' },
        ],
      },
    })
    expect(wrapper.find('a').attributes('href')).toBe('/app/a')
  })

  it('puts the middle in a menu', async () => {
    const wrapper = mount(MBreadcrumb, {
      ...withMuz(),
      props: { items: WAY, max: 3 },
    })
    expect(wrapper.findAll('a').map(link => link.text())).toEqual(['Home', 'Design'])
    await wrapper.find('button[aria-label="Show more"]').trigger('click')
    await settle()
    expect([
      ...document.querySelectorAll('[role=menuitem]'),
    ].map(el => el.textContent!.trim())).toEqual(['Projects', '2026'])
  })

  it('does not hide a single page', () => {
    expect(mount(MBreadcrumb, {
      ...withMuz(),
      props: { items: WAY, max: 4 },
    }).findAll('a')).toHaveLength(4)
  })

  it('keeps the name of an icon', () => {
    const wrapper = mount(MBreadcrumb, {
      ...withMuz(),
      props: {
        items: [
          {
            label: 'Home',
            icon: 'home',
            iconOnly: true,
            href: '/',
          },
          { label: 'A' },
        ],
      },
    })
    expect(wrapper.find('a .sr-only').text()).toBe('Home')
  })
})

describe('mSkeleton', () => {
  const skeleton = (props: object = {}, slots: object = {}, options: object = {}) => mount(MSkeleton, {
    ...withMuz(options),
    props,
    slots,
  })

  it('has lines', () => {
    expect(skeleton({ lines: 3 }).findAll('[aria-hidden=true] > span')).toHaveLength(3)
    expect(skeleton({ lines: 3, shape: 'box' }).element.children).toHaveLength(1)
  })

  it('is announced only with a label', () => {
    expect(skeleton().attributes('aria-hidden')).toBe('true')
    const wrapper = skeleton({ label: 'Loading' })
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.text()).toBe('Loading')
  })

  it('covers the slot until it is loaded', async () => {
    const wrapper = skeleton({}, {
      default: () => h('button', 'Follow'),
    })
    expect(wrapper.find('[inert] button').exists()).toBe(true)
    await wrapper.setProps({ loading: false })
    expect(wrapper.html()).toBe('<button>Follow</button>')
  })

  it('stands still by default, and when animations are off', () => {
    expect(skeleton().html()).not.toContain('animate-')
    expect(skeleton({ animation: 'pulse' }).html()).toContain('animate-skeleton-pulse')
    expect(skeleton({ animation: 'wave' }).html()).toContain('animate-skeleton-wave')
    expect(skeleton({ animation: 'wave' }, {}, { disableAnimation: true }).html()).not.toContain('animate-')
    expect(skeleton({ disableAnimation: true }).html()).not.toContain('animate-')
  })
})

describe('mDivider', () => {
  it('has an opacity', () => {
    expect(mount(MDivider, {
      ...withMuz(),
      props: { opacity: 0 },
    }).attributes('style')).toContain('--mz-divider-opacity: 0')
    expect(mount(MDivider, withMuz()).attributes('style')).toBeUndefined()
  })
})
