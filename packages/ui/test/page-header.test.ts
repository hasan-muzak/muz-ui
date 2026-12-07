import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MButton, MPageHeader } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mPageHeader', () => {
  it('is the page\'s heading, with its description', () => {
    const wrapper = mount(MPageHeader, {
      props: { title: 'Invoices', description: 'Everything billed this year.' },
      ...withMuz(),
    })
    expect(wrapper.get('h1').text()).toBe('Invoices')
    expect(wrapper.text()).toContain('Everything billed this year.')
    expect(wrapper.find('nav').exists()).toBe(false)
  })

  it('takes another level for a heading inside a page', () => {
    const wrapper = mount(MPageHeader, {
      props: { title: 'Members', level: 2 },
      ...withMuz(),
    })
    expect(wrapper.find('h1').exists()).toBe(false)
    expect(wrapper.get('h2').text()).toBe('Members')
  })

  it('has the way to the page above it, and a back button that is a link', () => {
    const wrapper = mount(MPageHeader, {
      props: {
        title: 'INV-2041',
        breadcrumb: [
          { label: 'Billing', href: '/billing' },
          { label: 'INV-2041' },
        ],
        back: '/billing',
        backLabel: 'Back to billing',
      },
      ...withMuz(),
    })
    expect(wrapper.get('nav').text()).toContain('Billing')
    const back = wrapper.get('a[aria-label="Back to billing"]')
    expect(back.attributes('href')).toBe('/billing')
  })

  it('puts meta beside the title, actions at the end and the rest below', () => {
    const wrapper = mount(MPageHeader, {
      props: {
        title: 'Acme',
        icon: 'domain',
        ui: { root: 'border-b border-outline-variant pb-4' },
      },
      slots: {
        meta: () => h('span', { class: 'meta' }, 'Active'),
        actions: () => h(MButton, null, () => 'Edit'),
        default: () => h('div', { class: 'tabs' }, 'Tabs'),
      },
      ...withMuz(),
    })
    expect(wrapper.get('h1').element.parentElement!.textContent).toContain('Active')
    expect(wrapper.get('button').text()).toBe('Edit')
    const root = wrapper.get('header')
    expect(root.element.lastElementChild!.textContent).toBe('Tabs')
    expect(root.classes()).toContain('border-b')
    expect(wrapper.find('[data-mz-icon]').exists()).toBe(true)
  })
})
