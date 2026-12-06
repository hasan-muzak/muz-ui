import type { FabMenuItem } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { createMuz, MFab, MFabMenu } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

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
      'px-5',
      'text-sm',
      '[--mz-icon-size:1rem]',
      'shadow-elevation-3',
    ]))
    expect(wrapper.attributes('data-extended')).toBeUndefined()
  })

  it('follows the sizes, variants and lowering of the spec', () => {
    expect(fab({ size: 'xs' }).classes()).toEqual(expect.arrayContaining(['h-9', 'rounded-sm', 'px-2', 'text-xs']))
    expect(fab({ size: 'sm' }).classes()).toEqual(expect.arrayContaining(['h-10', 'rounded-md']))
    expect(fab({ size: 'lg' }).classes()).toEqual(expect.arrayContaining(['h-20', 'rounded-xl']))
    expect(fab({ size: 'xl' }).classes()).toEqual(expect.arrayContaining(['h-24', 'rounded-xl']))
    expect(fab({ variant: 'filled', color: 'tertiary' }).classes()).toEqual(expect.arrayContaining(['bg-tone', 'text-on-tone', 'tone-tertiary']))
    const lowered = fab({ variant: 'surface', lowered: true }).classes()
    expect(lowered).toEqual(expect.arrayContaining([
      'bg-surface-container-low',
      'text-tone',
      'shadow-elevation-1',
      'hover:shadow-elevation-2',
    ]))
    expect(lowered).not.toContain('shadow-elevation-3')
    expect(lowered).not.toContain('bg-surface-container-high')
  })

  it('takes any elevation, one level higher under the pointer', () => {
    expect(fab({ elevation: 0 }).classes()).toContain('shadow-none')
    expect(fab({ elevation: 2 }).classes()).toEqual(expect.arrayContaining(['shadow-elevation-2', 'hover:shadow-elevation-3']))
    // `elevation` wins over `lowered`.
    const classes = fab({ elevation: 4, lowered: true }).classes()
    expect(classes).toEqual(expect.arrayContaining(['shadow-elevation-4', 'hover:shadow-elevation-5']))
    expect(classes).not.toContain('shadow-elevation-1')
  })

  it('floats in a corner of the window, or of its container', () => {
    expect(fab().classes()).not.toContain('fixed')
    const corner = fab({ position: 'bottom-end' }).classes()
    expect(corner).toEqual(expect.arrayContaining([
      'fixed',
      'z-40',
      'end-4',
      'bottom-[max(1rem,env(safe-area-inset-bottom))]',
    ]))
    const middle = fab({ position: 'top', absolute: true }).classes()
    expect(middle).toEqual(expect.arrayContaining([
      'absolute',
      'inset-x-0',
      'mx-auto',
      'w-fit',
    ]))
    expect(middle).not.toContain('fixed')
  })

  it('shrinks away out of reach when it is not visible', () => {
    const wrapper = fab({ 'visible': false, 'aria-label': 'Compose' })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['scale-0', 'opacity-0']))
    expect(wrapper.attributes('inert')).toBeDefined()
    expect(fab().attributes('inert')).toBeUndefined()
  })

  it('shows a spinner and cannot be pressed while loading', () => {
    const wrapper = fab({ loading: true, label: 'Save' })
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.text()).not.toContain('edit')
    expect(wrapper.text()).toContain('Save')
  })

  it('puts a label beside the icon, with more room at the end', () => {
    const wrapper = fab({ label: 'Compose' })
    expect(wrapper.text()).toContain('Compose')
    expect(wrapper.attributes('data-extended')).toBe('')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['ps-4', 'pe-5']))
    expect(wrapper.classes()).not.toContain('px-5')
  })

  it('folds the label away and keeps it as the name', () => {
    const wrapper = fab({ label: 'Compose', extended: false })
    expect(wrapper.attributes('data-extended')).toBeUndefined()
    expect(wrapper.find('[data-folded]').exists()).toBe(true)
    // Still in the tree, so a screen reader names the button by it.
    expect(wrapper.find('[data-folded]').text()).toBe('Compose')
    expect(wrapper.classes()).toContain('px-5')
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

describe('mFab on scroll', () => {
  async function scrollTo(box: HTMLElement, y: number) {
    box.scrollTop = y
    box.dispatchEvent(new Event('scroll'))
    await nextTick()
  }

  it('hides while the page goes down and comes back on the way up', async () => {
    const box = document.createElement('div')
    document.body.append(box)
    const wrapper = fab({ 'scroll': 'hide', 'scrollTarget': box, 'aria-label': 'Compose' })
    await nextTick()
    await scrollTo(box, 200)
    expect(wrapper.attributes('data-hidden')).toBe('')
    expect(wrapper.attributes('inert')).toBeDefined()
    // A small move back is not a direction.
    await scrollTo(box, 198)
    expect(wrapper.attributes('data-hidden')).toBe('')
    await scrollTo(box, 150)
    expect(wrapper.attributes('data-hidden')).toBeUndefined()
    expect(wrapper.emitted('scrolled')).toEqual([
      [true],
      [false],
    ])
    box.remove()
  })

  it('folds its label instead with `fold`, and finds the box that scrolls around it', async () => {
    const box = document.createElement('div')
    box.style.overflowY = 'auto'
    document.body.append(box)
    const wrapper = mount(MFab, {
      props: { icon: 'edit', label: 'Compose', scroll: 'fold' },
      attachTo: box,
      global: {
        plugins: [
          createMuz({ syncRoot: false }),
        ],
      },
    })
    await nextTick()
    await scrollTo(box, 300)
    expect(wrapper.find('[data-folded]').exists()).toBe(true)
    expect(wrapper.attributes('data-hidden')).toBeUndefined()
    await scrollTo(box, 0)
    expect(wrapper.find('[data-folded]').exists()).toBe(false)
    wrapper.unmount()
    box.remove()
  })
})

describe('mFabMenu', () => {
  const items: FabMenuItem[] = [
    { label: 'Invoice', icon: 'receipt_long' },
    { label: 'Customer', icon: 'person_add' },
    { label: 'Docs', href: '#docs' },
  ]
  const menu = () => document.querySelector<HTMLElement>('[role="menu"]')
  const action = (label: string) => [
    ...document.querySelectorAll<HTMLElement>('[role="menuitem"]'),
  ].find(item => item.textContent!.includes(label))!

  async function render(props: Record<string, unknown> = {}) {
    const wrapper = mount(MFabMenu, {
      props: {
        'items': items,
        'aria-label': 'New',
        'disableAnimation': true,
        ...props,
      } as any,
      ...withMuz(),
    })
    await settle()
    return wrapper
  }

  it('opens its actions above the FAB, which turns into their close button', async () => {
    const wrapper = await render({ label: 'New' })
    const trigger = wrapper.get('[data-mz-fab-menu]')
    expect(trigger.attributes('aria-label')).toBe('New')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    await wrapper.setProps({ open: true })
    await settle()
    expect(menu()).not.toBeNull()
    expect([
      ...menu()!.querySelectorAll('[role="menuitem"]'),
    ].map(item => item.textContent!.trim())).toEqual([
      'receipt_longInvoice',
      'person_addCustomer',
      'Docs',
    ])
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(trigger.classes()).toEqual(expect.arrayContaining(['bg-tone', 'rounded-pill']))
    // The label folds into the close button.
    expect(trigger.find('[data-folded]').exists()).toBe(true)
    expect(menu()!.className).toContain('items-end')
    expect(action('Docs').tagName).toBe('A')
    expect(action('Docs').getAttribute('href')).toBe('#docs')
  })

  it('says which action was chosen, and closes', async () => {
    const onSelect = vi.fn()
    const wrapper = await render({
      items: [
        { label: 'Invoice', onSelect },
      ],
    })
    await wrapper.setProps({ open: true })
    await settle()
    action('Invoice').click()
    await settle()
    expect(onSelect).toHaveBeenCalledOnce()
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ label: 'Invoice' })
    const close = wrapper.emitted('close')!.at(-1)![0] as CustomEvent
    expect(close.detail.reason).toBe('select')
    expect(wrapper.emitted('update:open')!.at(-1)).toEqual([false])
  })

  it('closes on Escape', async () => {
    const wrapper = await render()
    await wrapper.setProps({ open: true })
    await settle()
    action('Invoice').focus()
    action('Invoice').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await settle()
    const close = wrapper.emitted('close')!.at(-1)![0] as CustomEvent
    expect(close.detail.reason).toBe('escape')
  })

  it('opens away from the edge the FAB floats at', async () => {
    const wrapper = await render({ position: 'top-start' })
    await wrapper.setProps({ open: true })
    await settle()
    expect(menu()!.className).toContain('items-start')
    expect(menu()!.className).toContain('[--mz-rise:-0.75rem]')
    expect(wrapper.get('[data-mz-fab-menu]').classes()).toEqual(expect.arrayContaining(['fixed', 'start-4']))
  })
})
