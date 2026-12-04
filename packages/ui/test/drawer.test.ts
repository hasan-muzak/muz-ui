import type { DrawerCloseEvent } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MDialog, MDrawer, MProvider } from '../src/runtime'
import { button, press, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function panels() {
  return [
    ...document.querySelectorAll<HTMLElement>('[role="dialog"]'),
  ]
}
const panel = () => panels()[0]
const titles = () => panels().map(el => el.querySelector('h2')!.textContent!.trim())

async function drawer(props: Record<string, unknown> = {}, slots = {}, options = {}) {
  const wrapper = mount(MDrawer, {
    props: { title: 'Title', disableAnimation: true, ...props } as any,
    slots,
    ...withMuz(options),
  })
  await settle()
  return wrapper
}

describe('mDrawer', () => {
  it('opens from its trigger, closes with its button and leaves nothing behind', async () => {
    const wrapper = await drawer({}, {
      trigger: () => h(MButton, null, () => 'Open'),
    })
    const before = document.body.children.length
    expect(panel()).toBeUndefined()
    button('Open').click()
    await settle()
    expect(titles()).toEqual(['Title'])
    expect(panel()!.dataset.side).toBe('right')
    button('Close').click()
    await settle()
    expect(document.body.children.length).toBe(before)
    expect(wrapper.emitted('update:open')).toEqual([
      [true],
      [false],
    ])
    expect(wrapper.emitted('closed')).toHaveLength(1)
  })

  it('says why it closes, and stays when told to', async () => {
    const reasons: string[] = []
    let keep = true
    await drawer({
      open: true,
      closable: true,
      onClose: (event: DrawerCloseEvent) => {
        reasons.push(event.detail.reason)
        if (keep)
          event.preventDefault()
      },
    }, {
      actions: ({ close }: any) => h(MButton, { onClick: close }, () => 'Done'),
    })
    await press('Escape')
    button('Close').click()
    button('Done').click()
    await settle()
    expect(reasons).toEqual(['escape', 'button', 'action'])
    expect(panel()).toBeDefined()
    keep = false
    await press('Escape')
    expect(panel()).toBeUndefined()
  })

  it('ignores Escape and swipes when not dismissible', async () => {
    await drawer({ open: true, side: 'bottom', dismissible: false })
    await press('Escape')
    expect(panel()).toBeDefined()
    expect(panel()!.hasAttribute('data-reka-swipe-ignore')).toBe(true)
    expect(panel()!.querySelector('.cursor-grab')).toBeNull()
  })

  it('lets a finger drag it anywhere, but a mouse only by the handle', async () => {
    await drawer({ open: true, side: 'bottom' }, {
      default: () => h('p', 'Text'),
    })
    const text = panel()!.querySelector('p')!
    const ignored = (pointerType: string) => {
      text.dispatchEvent(new PointerEvent('pointerdown', { pointerType, bubbles: true }))
      return !!text.closest('[data-reka-swipe-ignore]')
    }
    expect(ignored('mouse')).toBe(true)
    expect(ignored('touch')).toBe(false)
    expect(panel()!.querySelector('.cursor-grab')!.closest('[data-reka-swipe-ignore]')).toBeNull()
  })

  it('keeps the corners on the screen edge square, except when inset', async () => {
    const corners = async (props: object) => {
      const wrapper = await drawer({ open: true, ...props })
      const result = [
        ...panel()!.classList,
      ].filter(name => name.startsWith('rounded'))
      wrapper.unmount()
      return result
    }
    expect(await corners({})).toEqual(['rounded-lg', 'rounded-r-none'])
    expect(await corners({ side: 'bottom', radius: 'sm' })).toEqual(['rounded-sm', 'rounded-b-none'])
    expect(await corners({ side: 'left', inset: true })).toEqual(['rounded-lg'])
    expect(await corners({ class: 'rounded-none' })).toEqual(['rounded-none'])
  })

  it('has no overlay when it is not modal', async () => {
    const overlay = () => document.querySelector('.bg-overlay')
    const modal = await drawer({ open: true })
    expect(overlay()).not.toBeNull()
    modal.unmount()
    await drawer({ open: true, modal: false })
    expect(panel()).toBeDefined()
    expect(overlay()).toBeNull()
  })

  it('returns focus to whatever opened it, also without a trigger', async () => {
    const state = reactive({ open: false })
    mount({
      render: () => [
        h('button', { id: 'opener' }),
        h(MDrawer, {
          'title': 'T',
          'open': state.open,
          'onUpdate:open': (value: boolean) => { state.open = value },
        }, () => h('input', { id: 'field' })),
      ],
    }, withMuz({ disableAnimation: true }))
    document.getElementById('opener')!.focus()
    state.open = true
    await settle()
    expect(document.activeElement!.id).toBe('field')
    await press('Escape')
    expect(document.activeElement!.id).toBe('opener')
  })

  it('keeps the provider it was written in', async () => {
    mount({
      render: () => h(MProvider, { scheme: 'dark' }, () => h(MDrawer, { open: true, title: 'T' })),
    }, withMuz())
    await settle()
    expect(panel()!.closest('[data-mz-scheme="dark"]')).not.toBeNull()
  })

  it('renders its trigger on the server and hydrates without warnings', async () => {
    const App = {
      render: () => [
        h(MDrawer, { title: 'Closed' }, {
          trigger: () => h(MButton, null, () => 'Open'),
        }),
        h(MDrawer, { title: 'Initially open', open: true }),
      ],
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
    expect(titles()).toEqual(['Initially open'])
    client.unmount()
    container.remove()
  })
})

describe('modals inside modals', () => {
  /** Nests the given components, each opened by a button in the one before. */
  async function nest(...components: (typeof MDialog | typeof MDrawer)[]) {
    const open = reactive(components.map(() => false))
    const level = (index: number): any => index < components.length && h(components[index] as any, {
      'title': `L${index}`,
      'open': open[index],
      'onUpdate:open': (value: boolean) => { open[index] = value },
    }, () => [
      h('button', {
        id: `to${index + 1}`,
        onClick: () => { open[index + 1] = true },
      }, `to${index + 1}`),
      level(index + 1),
    ])
    mount({
      render: () => [
        h('button', { id: 'to0' }, 'to0'),
        level(0),
      ],
    }, withMuz({ disableAnimation: true }))
    for (const index of components.keys()) {
      document.getElementById(`to${index}`)!.focus()
      open[index] = true
      await settle()
    }
    return open
  }

  const combinations = {
    'dialog > dialog > dialog': [MDialog, MDialog, MDialog],
    'drawer > drawer > drawer': [MDrawer, MDrawer, MDrawer],
    'dialog > drawer > dialog': [MDialog, MDrawer, MDialog],
    'drawer > dialog > drawer': [MDrawer, MDialog, MDrawer],
  }
  for (const [name, components] of Object.entries(combinations)) {
    it(`${name}: Escape closes one at a time and hands focus back`, async () => {
      await nest(...components)
      expect(titles()).toEqual(['L0', 'L1', 'L2'])
      for (const [left, focus] of [
        [
          ['L0', 'L1'],
          'to2',
        ],
        [
          ['L0'],
          'to1',
        ],
        [[], 'to0'],
      ] as const) {
        await press('Escape')
        expect(titles()).toEqual(left)
        expect(document.activeElement!.id).toBe(focus)
      }
    })

    it(`${name}: closing the outermost closes everything inside`, async () => {
      const open = await nest(...components)
      open[0] = false
      await settle()
      expect(titles()).toEqual([])
      expect([...open]).toEqual([false, false, false])
      expect(document.activeElement!.id).toBe('to0')
      expect(document.body.style.pointerEvents).toBe('')
      open[0] = true
      await settle()
      expect(titles()).toEqual(['L0'])
    })
  }

  it('covers the page fully once, also from a non-modal drawer', async () => {
    const overlays = () => [
      ...document.querySelectorAll('[class*="bg-overlay"]'),
    ].map(el => el.classList.contains('bg-overlay'))
    const nested = (modal: boolean) => mount({
      render: () => h(MDrawer, { open: true, title: 'A', modal }, () => h(MDialog, { open: true, title: 'B' }, () => h(MDrawer, { open: true, title: 'C' }))),
    }, withMuz({ disableAnimation: true }))
    const wrapper = nested(true)
    await settle()
    expect(overlays()).toEqual([true, false, false])
    wrapper.unmount()
    nested(false)
    await settle()
    expect(overlays()).toEqual([true, false])
  })

  it('pushes drawers back by the number of drawers above them', async () => {
    const open = await nest(MDrawer, MDialog, MDrawer)
    const depth = () => panels().map(el => el.style.getPropertyValue('--mz-stacked'))
    expect(depth()).toEqual(['1', '', '0'])
    open[2] = false
    await settle()
    expect(depth()).toEqual(['0', ''])
  })
})
