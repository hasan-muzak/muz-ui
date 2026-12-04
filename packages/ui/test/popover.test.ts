import type { PopoverCloseEvent } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MDialog, MDrawer, MPopover, MProvider, MTooltip } from '../src/runtime'
import { button, press, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const popover = () => document.querySelector<HTMLElement>('[data-reka-popper-content-wrapper] > [role="dialog"]')
/** Reka loads the content on demand the first time. */
async function shown() {
  await vi.waitFor(() => expect(popover()).not.toBeNull())
  await settle()
}
const trigger = {
  trigger: () => h(MButton, null, () => 'Open'),
}

async function render(props: Record<string, unknown> = {}, slots: Record<string, unknown> = trigger, options = {}) {
  const wrapper = mount(MPopover, {
    props: { disableAnimation: true, ...props } as any,
    slots: slots as any,
    ...withMuz(options),
  })
  await settle()
  return wrapper
}

async function pressOutside(element: Element): Promise<void> {
  element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))
  await settle()
}

describe('mPopover', () => {
  it('is toggled by its trigger and leaves nothing behind', async () => {
    const wrapper = await render({}, {
      ...trigger,
      default: () => 'Content',
    })
    const before = document.body.children.length
    button('Open').click()
    await shown()
    expect(popover()!.textContent).toContain('Content')
    expect(button('Open').getAttribute('aria-expanded')).toBe('true')
    button('Open').click()
    await settle()
    expect(popover()).toBeNull()
    expect(document.body.children.length).toBe(before)
    expect(wrapper.emitted('closed')).toHaveLength(1)
    expect((wrapper.emitted('close')![0]![0] as PopoverCloseEvent).detail.reason).toBe('trigger')
  })

  it('says why it closes, and stays when told to', async () => {
    const reasons: string[] = []
    let keep = true
    await render({
      open: true,
      closable: true,
      onClose: (event: PopoverCloseEvent) => {
        reasons.push(event.detail.reason)
        if (keep)
          event.preventDefault()
      },
    }, {
      ...trigger,
      actions: ({ close }: any) => h(MButton, { onClick: close }, () => 'Done'),
    })
    await shown()
    await press('Escape')
    await pressOutside(document.body)
    for (const label of ['Open', 'Close', 'Done']) {
      button(label).click()
      await settle()
    }
    expect(reasons).toEqual([
      'escape',
      'outside',
      'trigger',
      'button',
      'action',
    ])
    expect(popover()).not.toBeNull()
    keep = false
    await press('Escape')
    expect(popover()).toBeNull()
  })

  it('ignores Escape and presses outside when not dismissible', async () => {
    const wrapper = await render({ open: true, dismissible: false })
    await shown()
    await press('Escape')
    await pressOutside(document.body)
    expect(popover()).not.toBeNull()
    expect(wrapper.emitted('close')).toBeUndefined()
    button('Open').click()
    await settle()
    expect(popover()).toBeNull()
  })

  it('is named by its title, or else by its trigger', async () => {
    const wrapper = await render({ open: true })
    await shown()
    expect(popover()!.getAttribute('aria-labelledby')).toBe(button('Open').id)
    expect(popover()!.hasAttribute('aria-describedby')).toBe(false)
    await wrapper.setProps({ title: 'Share', description: 'With anyone' } as any)
    const text = (name: string) => document.getElementById(popover()!.getAttribute(name)!)!.textContent!.trim()
    expect(text('aria-labelledby')).toBe('Share')
    expect(text('aria-describedby')).toBe('With anyone')
  })

  it('takes its name from `aria-label` when there is no title', async () => {
    await render({ 'open': true, 'aria-label': 'Filters' })
    await shown()
    expect(popover()!.getAttribute('aria-label')).toBe('Filters')
    expect(popover()!.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('takes content without padding with a single class', async () => {
    await render({
      open: true,
      ui: { body: 'p-0' },
    }, {
      ...trigger,
      default: () => h('ul'),
    })
    await shown()
    const body = document.querySelector('ul')!.parentElement!
    expect([...body.classList].filter(name => /^(?:\w+:)?p[xytblse]?-/.test(name))).toEqual(['p-0'])
  })

  it('returns focus, with a trigger and without one', async () => {
    const state = reactive({ open: false })
    mount({
      render: () => [
        h(MPopover, null, {
          ...trigger,
          default: () => h('input', { id: 'a' }),
        }),
        h('button', { id: 'opener' }),
        h('button', { id: 'other' }),
        h(MPopover, {
          'open': state.open,
          'onUpdate:open': (value: boolean) => { state.open = value },
        }, () => h('input', { id: 'b' })),
      ],
    }, withMuz({ disableAnimation: true }))
    await settle()
    button('Open').focus()
    button('Open').click()
    await shown()
    expect(document.activeElement!.id).toBe('a')
    await press('Escape')
    expect(document.activeElement).toBe(button('Open'))

    const opener = document.getElementById('opener')!
    opener.focus()
    state.open = true
    await shown()
    expect(document.activeElement!.id).toBe('b')
    await press('Escape')
    expect(document.activeElement).toBe(opener)

    // Focus that has moved on stays where it is.
    state.open = true
    await shown()
    document.getElementById('other')!.focus()
    await settle()
    expect(popover()).toBeNull()
    expect(document.activeElement!.id).toBe('other')
  })

  it('leaves a press on the button that opened it to that button', async () => {
    const state = reactive({ open: false })
    mount({
      render: () => [
        h('button', {
          id: 'toggle',
          onClick: () => { state.open = !state.open },
        }),
        h(MPopover, {
          'open': state.open,
          'onUpdate:open': (value: boolean) => { state.open = value },
        }),
      ],
    }, withMuz({ disableAnimation: true }))
    await settle()
    const toggle = document.getElementById('toggle')!
    toggle.focus()
    toggle.click()
    await shown()
    await pressOutside(toggle)
    expect(popover()).not.toBeNull()
    toggle.click()
    await settle()
    expect(popover()).toBeNull()
  })

  it('shares its trigger with a tooltip', async () => {
    await render({}, {
      trigger: () => h(MTooltip, { text: 'Hint' }, () => h(MButton, null, () => 'Open')),
    })
    button('Open').click()
    await shown()
    expect(button('Open').getAttribute('aria-expanded')).toBe('true')
  })

  it('keeps the provider it was written in', async () => {
    mount({
      render: () => h(MProvider, { scheme: 'dark' }, () => h(MPopover, { open: true }, trigger)),
    }, withMuz())
    await shown()
    expect(popover()!.closest('[data-mz-scheme="dark"]')).not.toBeNull()
    expect(popover()!.className).toContain('animate-pop-in')
  })

  it('renders its trigger on the server and hydrates without warnings', async () => {
    const App = {
      render: () => h(MPopover, { title: 'T' }, trigger),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = await renderToString(server)
    expect(container.textContent).toContain('Open')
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
    container.remove()
  })
})

describe('popovers and modals in one another', () => {
  for (const [name, modal] of Object.entries({ MDialog, MDrawer })) {
    it(`a press outside, or Escape, closes the popover before the ${name} around it`, async () => {
      mount({
        render: () => h(modal as any, { open: undefined, title: 'M' }, {
          trigger: () => h(MButton, null, () => 'Modal'),
          default: () => h(MPopover, null, trigger),
        }),
      }, withMuz({ disableAnimation: true }))
      const modals = () => document.querySelectorAll('[role="dialog"]:not([data-reka-popper-content-wrapper] > *)').length
      button('Modal').click()
      await settle()
      for (const dismiss of [
        () => press('Escape'),
        () => pressOutside(document.querySelector('.bg-overlay')!),
      ]) {
        button('Open').click()
        await shown()
        await dismiss()
        expect(popover()).toBeNull()
        expect(modals()).toBe(1)
      }
      await pressOutside(document.querySelector('.bg-overlay')!)
      expect(modals()).toBe(0)
    })

    it(`stays open under a ${name} opened from it`, async () => {
      await render({}, {
        ...trigger,
        default: () => h(modal as any, { title: 'M' }, {
          trigger: () => h(MButton, null, () => 'Modal'),
          default: () => h('input', { id: 'field' }),
        }),
      })
      button('Open').click()
      await shown()
      button('Modal').focus()
      button('Modal').click()
      await settle()
      expect(document.activeElement!.id).toBe('field')
      // The page was not covered yet.
      expect(document.querySelector('.bg-overlay')).not.toBeNull()
      expect(popover()).not.toBeNull()
      await press('Escape')
      expect(document.getElementById('field')).toBeNull()
      expect(popover()).not.toBeNull()
      expect(document.activeElement).toBe(button('Modal'))
      await press('Escape')
      expect(popover()).toBeNull()
      expect(document.activeElement).toBe(button('Open'))
    })
  }

  it('closes popovers in a popover one by one with Escape, and all with a press on the page', async () => {
    const all = () => document.querySelectorAll('[data-reka-popper-content-wrapper]').length
    await render({}, {
      ...trigger,
      default: () => h(MPopover, null, {
        trigger: () => h(MButton, null, () => 'Inner'),
        default: () => h('input', { id: 'field' }),
      }),
    })
    for (const dismiss of ['escape', 'press']) {
      button('Open').click()
      await shown()
      button('Inner').click()
      await settle()
      expect(all()).toBe(2)
      if (dismiss === 'escape') {
        await press('Escape')
        expect(all()).toBe(1)
        await press('Escape')
      }
      else {
        await pressOutside(document.body)
      }
      expect(all()).toBe(0)
    }
  })
})
