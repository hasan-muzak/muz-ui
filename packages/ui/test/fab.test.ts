import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { createMuz, MFab } from '../src/runtime'

function fab(props: object = {}, components: Record<string, object> = {}) {
  return mount(MFab, {
    props: { icon: 'edit', ...props },
    global: {
      plugins: [
        createMuz({ syncRoot: false }),
      ],
      components,
    },
  })
}

describe('mFab', () => {
  it('is a raised square of the tone\'s container colour, 56px by default', () => {
    const wrapper = fab({ 'aria-label': 'Compose' })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.attributes('aria-label')).toBe('Compose')
    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'tone-primary',
      'bg-tone-container',
      'text-on-tone-container',
      'h-14',
      'min-w-14',
      'rounded-lg',
      'px-4',
      'shadow-elevation-3',
    ]))
    expect(wrapper.attributes('data-extended')).toBeUndefined()
  })

  it('follows the sizes, variants and lowering of the spec', () => {
    expect(fab({ size: 'sm' }).classes()).toEqual(expect.arrayContaining(['h-10', 'rounded-md']))
    expect(fab({ size: 'lg' }).classes()).toEqual(expect.arrayContaining(['h-24', 'rounded-xl']))
    expect(fab({ variant: 'filled', color: 'tertiary' }).classes()).toEqual(expect.arrayContaining(['bg-tone', 'text-on-tone', 'tone-tertiary']))
    const lowered = fab({ variant: 'surface', lowered: true }).classes()
    expect(lowered).toEqual(expect.arrayContaining(['bg-surface-container-low', 'text-tone', 'shadow-elevation-1']))
    expect(lowered).not.toContain('shadow-elevation-3')
    expect(lowered).not.toContain('bg-surface-container-high')
  })

  it('puts a label beside the icon, with more room at the end', () => {
    const wrapper = fab({ label: 'Compose' })
    expect(wrapper.text()).toContain('Compose')
    expect(wrapper.attributes('data-extended')).toBe('')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['ps-4', 'pe-5']))
    expect(wrapper.classes()).not.toContain('px-4')
  })

  it('folds the label away and keeps it as the name', () => {
    const wrapper = fab({ label: 'Compose', extended: false })
    expect(wrapper.attributes('data-extended')).toBeUndefined()
    expect(wrapper.find('[data-folded]').exists()).toBe(true)
    // Still in the tree, so a screen reader names the button by it.
    expect(wrapper.find('[data-folded]').text()).toBe('Compose')
    expect(wrapper.classes()).toContain('px-4')
  })

  it('takes the label from the default slot', () => {
    const wrapper = mount(MFab, {
      slots: {
        default: () => h('b', 'Write'),
      },
      global: {
        plugins: [
          createMuz({ syncRoot: false }),
        ],
      },
    })
    expect(wrapper.find('b').text()).toBe('Write')
    expect(wrapper.attributes('data-extended')).toBe('')
  })

  it('is a link of the router with `to`, and goes nowhere while disabled', () => {
    const RouterLink = {
      props: ['to'],
      setup(props: { to: string }, { slots }: any) {
        return () => h('a', { 'href': `/app${props.to}`, 'data-router': '' }, slots.default?.())
      },
    }
    const link = fab({ to: '/new' }, { RouterLink })
    expect(link.attributes()).toMatchObject({ 'href': '/app/new', 'data-router': '' })
    const off = fab({ to: '/new', disabled: true }, { RouterLink })
    expect(off.element.tagName).toBe('A')
    expect(off.attributes('href')).toBeUndefined()
    expect(off.attributes('aria-disabled')).toBe('true')
  })
})
