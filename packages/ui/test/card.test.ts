import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { MButton, MCard, MCardGroup, MCardSection } from '../src/runtime'
import { button, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

function card(props = {}, slots = {}) {
  return mount(MCard, {
    props,
    slots,
    ...withMuz(),
  })
}

describe('mCard', () => {
  it('has only the parts that are used', () => {
    const wrapper = card({}, { default: 'Content' })
    expect(wrapper.find('h3').exists()).toBe(false)
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.text()).toBe('Content')
  })

  it('renders the heading at its level', () => {
    expect(card({ title: 'Title', headingLevel: 2 }).find('h2').text()).toBe('Title')
  })

  it('is a button behind its content', async () => {
    const onClick = vi.fn()
    const inner = vi.fn()
    const wrapper = card(
      {
        'title': 'Website',
        'description': 'acme.dev',
        'pressable': true,
        onClick,
        'aria-pressed': true,
        'data-id': 'a',
      },
      {
        actions: () => h(MButton, { 'aria-label': 'More', 'onClick': inner }),
      },
    )
    const cover = wrapper.find('button')
    expect(cover.attributes('type')).toBe('button')
    expect(cover.attributes('aria-pressed')).toBe('true')
    expect(document.getElementById(cover.attributes('aria-labelledby')!)!.textContent).toContain('Website')
    expect(document.getElementById(cover.attributes('aria-describedby')!)!.textContent).toContain('acme.dev')
    expect(wrapper.attributes('data-id')).toBe('a')
    await cover.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
    button('More').click()
    expect(inner).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is named by its content without a title, and by aria-label before both', () => {
    const named = card({ href: '/a' }, { default: 'All of it' }).find('a')
    expect(document.getElementById(named.attributes('aria-labelledby')!)!.textContent).toContain('All of it')
    const labelled = card({ 'href': '/a', 'title': 'Title', 'aria-label': 'Other' }).find('a')
    expect(labelled.attributes('aria-label')).toBe('Other')
    expect(labelled.attributes('aria-labelledby')).toBeUndefined()
  })

  it('can not be pressed while disabled', async () => {
    const onClick = vi.fn()
    const pressable = card({
      pressable: true,
      disabled: true,
      title: 'A',
      onClick,
    })
    expect(pressable.find('button').attributes('disabled')).toBeDefined()
    const link = card({
      href: '/a',
      disabled: true,
      title: 'B',
      onClick,
    }).find('a')
    expect(link.attributes('href')).toBeUndefined()
    expect(link.attributes('aria-disabled')).toBe('true')
    await link.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
  })

  it('opens and closes without v-model', async () => {
    const wrapper = card({ title: 'Title', collapsible: true }, { default: 'Content' })
    const toggle = wrapper.find('button')
    const content = document.getElementById(toggle.attributes('aria-controls')!)!
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(content.hasAttribute('inert')).toBe(false)
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(content.hasAttribute('inert')).toBe(true)
    expect(wrapper.emitted('update:open')).toEqual([
      [false],
    ])
  })

  it('says that it is loading', () => {
    const wrapper = card({ loading: true, title: 'Title' })
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('[role=progressbar]').attributes('aria-label')).toBe('Loading')
  })

  it('puts the corners on the box', () => {
    expect(card({ radius: 'xl' }, { default: 'A' }).classes()).toContain('rounded-xl')
    const outside = card({ radius: 'xl', layout: 'outside' }, { default: 'A' })
    expect(outside.classes()).not.toContain('rounded-xl')
    expect(outside.find('.rounded-xl').text()).toBe('A')
  })
})

describe('mCardGroup', () => {
  it('hands its settings on, and a card has the last word', async () => {
    const wrapper = mount(MCardGroup, {
      props: { radius: 'xl' },
      slots: {
        default: () => [
          h(MCard, { title: 'A' }),
          h(MCard, { title: 'B', radius: 'sm' }, () => h(MCard, { title: 'C' })),
        ],
      },
      ...withMuz(),
    })
    const [a, b, c] = wrapper.findAllComponents(MCard)
    expect(a!.classes()).toContain('rounded-xl')
    expect(b!.classes()).toContain('rounded-sm')
    expect(c!.classes()).not.toContain('rounded-xl')
    await wrapper.setProps({ radius: 'lg' })
    await nextTick()
    expect(a!.classes()).toContain('rounded-lg')
  })

  it('is a list when asked to', () => {
    const wrapper = mount(MCardGroup, {
      props: { as: 'ul' },
      ...withMuz(),
    })
    expect(wrapper.element.tagName).toBe('UL')
    expect(wrapper.attributes('role')).toBe('list')
  })
})

describe('mCardSection', () => {
  it('renders a heading below that of the card', () => {
    const wrapper = card({ title: 'Card' }, {
      default: () => h(MCardSection, { title: 'Section' }, () => 'Content'),
    })
    expect(wrapper.find('h4').text()).toBe('Section')
  })
})

describe('mButton', () => {
  it('is square with an icon alone', () => {
    const classes = (props: object, slot?: string) => mount(MButton, {
      props,
      slots: slot
        ? { default: slot }
        : {},
      ...withMuz(),
    }).classes()
    expect(classes({ icon: 'add' })).toContain('aspect-square')
    expect(classes({ icon: 'add' }, 'Add')).not.toContain('aspect-square')
    expect(classes({ icon: 'add', block: true })).not.toContain('aspect-square')
  })
})
