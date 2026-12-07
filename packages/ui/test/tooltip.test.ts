import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { createSSRApp, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MDialog, MDrawer, MProvider, MTooltip } from '../src/runtime'
import { button, press, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const bubble = () => document.querySelector<HTMLElement>('[data-reka-popper-content-wrapper] > [data-variant]')

async function tooltip(props: Record<string, unknown> = {}, slots = {}, options = {}) {
  const wrapper = mount(MTooltip, {
    props: { text: 'Hint', disableAnimation: true, ...props } as any,
    slots: {
      default: () => h(MButton, null, () => 'Save'),
      ...slots,
    },
    ...withMuz(options),
  })
  await settle()
  return wrapper
}
/** Reka loads the content on demand the first time. */
const shown = () => vi.waitFor(() => expect(bubble()).not.toBeNull())

describe('mTooltip', () => {
  it('is in the page only while open, and describes its element', async () => {
    const before = document.body.children.length
    const wrapper = await tooltip()
    await wrapper.setProps({ open: true } as any)
    await shown()
    await settle()
    expect(bubble()!.textContent).toContain('Hint')
    const id = button('Save').getAttribute('aria-describedby')!
    expect(document.getElementById(id)!.getAttribute('role')).toBe('tooltip')
    await wrapper.setProps({ open: false } as any)
    await settle()
    expect(bubble()).toBeNull()
    expect(document.body.children.length).toBe(before + 1)
  })

  it('opens after the delay, and at once when another has just closed', async () => {
    const enter = (label: string) => {
      button(label).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
      return settle().then(() => button(label).dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true })))
    }
    const open: string[] = []
    const item = (label: string) => h(MTooltip, {
      'text': label,
      'delay': 80,
      'onUpdate:open': (value?: boolean) => { value && open.push(label) },
    }, () => h(MButton, null, () => label))
    mount({
      render: () => [
        item('A'),
        item('B'),
      ],
    }, withMuz({ disableAnimation: true }))
    await settle()
    await new Promise(resolve => setTimeout(resolve, 310))
    await enter('A')
    await settle()
    expect(open).toEqual([])
    await vi.waitFor(() => expect(open).toEqual(['A']))
    await enter('B')
    await settle()
    expect(open).toEqual(['A', 'B'])
  })

  it('a tooltip still fading out goes at once when another opens', async () => {
    // jsdom runs no animations; this makes the closing one wait for its animation to end.
    const real = window.getComputedStyle
    const spy = vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) => {
      const style = real(el, pseudo)
      return new Proxy(style, {
        get: (target, key) => key === 'animationName'
          ? 'fade'
          : Reflect.get(target, key),
      })
    })
    onTestFinished(() => spy.mockRestore())
    const one = await tooltip({ text: 'One', disableAnimation: false })
    const two = await tooltip({ text: 'Two', disableAnimation: false }, {
      default: () => h(MButton, null, () => 'Other'),
    })
    await one.setProps({ open: true } as any)
    await vi.waitFor(() => expect(document.body.textContent).toContain('One'))
    await one.setProps({ open: false } as any)
    await settle()
    expect(document.body.textContent).toContain('One')
    await two.setProps({ open: true } as any)
    await vi.waitFor(() => expect(document.body.textContent).toContain('Two'))
    await settle()
    expect(document.body.textContent).not.toContain('One')
  })

  it('closes on Escape before the dialog it is in', async () => {
    mount({
      render: () => h(MDialog, { open: true, title: 'T' }, () => h(MTooltip, { text: 'Hint', open: true }, () => h(MButton, null, () => 'Save'))),
    }, withMuz({ disableAnimation: true }))
    await shown()
    await settle()
    await press('Escape')
    expect(bubble()).toBeNull()
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()
    await press('Escape')
    expect(document.querySelector('[role="dialog"]')).toBeNull()
  })

  it('passes attributes to its element, so it can be a trigger', async () => {
    mount({
      render: () => h(MDialog, { title: 'Opened' }, {
        trigger: () => h(MTooltip, { text: 'Hint' }, () => h(MButton, null, () => 'Open')),
      }),
    }, withMuz({ disableAnimation: true }))
    await settle()
    expect(button('Open').getAttribute('aria-haspopup')).toBe('dialog')
    button('Open').focus()
    button('Open').click()
    await settle()
    expect(document.querySelector('[role="dialog"]')!.textContent).toContain('Opened')
    await press('Escape')
    expect(document.activeElement).toBe(button('Open'))
  })

  for (const [name, component] of Object.entries({ MDialog, MDrawer })) {
    it(`opens on focus, but not when a closing ${name} gives focus back`, async () => {
      const opened: unknown[] = []
      const state = reactive({ open: false })
      const hint = (label: string, onClick?: () => void) => h(MTooltip, {
        'text': label,
        'onUpdate:open': (value?: boolean) => { opened.push(value) },
      }, () => h(MButton, { onClick }, () => label))
      mount({
        render: () => [
          h(component as any, { title: 'T' }, {
            trigger: () => hint('Trigger'),
          }),
          hint('Model', () => { state.open = true }),
          h(component as any, {
            'title': 'T',
            'open': state.open,
            'onUpdate:open': (value: boolean) => { state.open = value },
          }),
        ],
      }, withMuz({ disableAnimation: true }))
      await settle()
      for (const label of ['Trigger', 'Model']) {
        opened.length = 0
        button(label).focus()
        await settle()
        expect(opened).toEqual([true])
        button(label).click()
        await settle()
        expect(document.querySelector('[role="dialog"]')).not.toBeNull()
        await press('Escape')
        expect(document.activeElement).toBe(button(label))
        expect(opened, label).toEqual([true, false])
      }
    })
  }

  it('never opens without text or when disabled', async () => {
    for (const props of [
      { text: undefined },
      { disabled: true },
    ]) {
      const wrapper = await tooltip({ delay: 0, ...props })
      button('Save').dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))
      await settle()
      expect(wrapper.emitted('update:open')).toBeUndefined()
      wrapper.unmount()
    }
  })

  it('takes classes, a radius, a variant and markup', async () => {
    await tooltip({
      open: true,
      variant: 'surface',
      radius: 'none',
      class: 'max-w-40',
      arrow: true,
    }, {
      content: () => h('b', 'Bold'),
    })
    await shown()
    expect(bubble()!.dataset.variant).toBe('surface')
    expect(bubble()!.classList).toContain('rounded-none')
    expect(bubble()!.classList).toContain('max-w-40')
    expect(bubble()!.querySelector('b')).not.toBeNull()
    expect(bubble()!.querySelector('svg')).not.toBeNull()
  })

  it('keeps the provider it was written in, and animates unless turned off', async () => {
    mount({
      render: () => h(MProvider, { scheme: 'dark' }, () => h(MTooltip, { open: true, text: 'Hint' }, () => h(MButton, null, () => 'Save'))),
    }, withMuz())
    await shown()
    expect(bubble()!.closest('[data-mz-scheme="dark"]')).not.toBeNull()
    expect(bubble()!.className).toContain('animate-pop-in')
  })

  it('renders only its element on the server and hydrates without warnings', async () => {
    const App = {
      render: () => h(MTooltip, { text: 'Hint', class: 'x' }, () => h(MButton, null, () => 'Save')),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.textContent).toContain('Save')
    expect(container.textContent).not.toContain('Hint')
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz({ syncRoot: false }))
    client.mount(container)
    await settle()
    expect(warnings).toEqual([])
    client.unmount()
  })
})
