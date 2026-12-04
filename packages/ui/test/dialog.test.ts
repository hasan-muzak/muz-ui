import type { DialogCloseEvent } from '../src/runtime'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MAlert, MButton, MDialog, MProvider } from '../src/runtime'

enableAutoUnmount(afterEach)

function withMuz(options = {}) {
  return {
    attachTo: document.body,
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
  }
}

const panel = () => document.querySelector<HTMLElement>('[role="dialog"]')
function button(label: string) {
  return [
    ...document.querySelectorAll<HTMLButtonElement>('button'),
  ].find(el => (el.ariaLabel ?? el.getAttribute('aria-label') ?? '') === label || el.textContent!.trim() === label)!
}
async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 5))
  await flushPromises()
}
async function press(key: string) {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await settle()
}

async function dialog(props: Record<string, unknown> = {}, slots = {}, options = {}) {
  const wrapper = mount(MDialog, {
    props: { title: 'Title', disableAnimation: true, ...props } as any,
    slots,
    ...withMuz(options),
  })
  await settle()
  return wrapper
}

describe('mDialog', () => {
  it('opens from its trigger and closes with the close button, without v-model', async () => {
    const wrapper = await dialog({ description: 'Text' }, {
      trigger: () => h(MButton, null, () => 'Open'),
    })
    expect(panel()).toBeNull()
    expect(button('Open').getAttribute('aria-haspopup')).toBe('dialog')
    button('Open').click()
    await settle()
    expect(panel()!.textContent).toContain('Title')
    expect(button('Open').getAttribute('aria-expanded')).toBe('true')
    button('Close').click()
    await settle()
    expect(panel()).toBeNull()
    expect(wrapper.emitted('update:open')).toEqual([
      [true],
      [false],
    ])
    expect(wrapper.emitted('closed')).toHaveLength(1)
  })

  it('follows v-model:open and leaves nothing in the body when closed', async () => {
    const before = document.body.children.length
    const wrapper = await dialog({ open: false })
    expect(document.body.children.length).toBe(before + 1)
    await wrapper.setProps({ open: true } as any)
    await settle()
    expect(panel()).not.toBeNull()
    await wrapper.setProps({ open: false } as any)
    await settle()
    expect(document.body.children.length).toBe(before + 1)
    expect(wrapper.emitted('close')).toBeUndefined()
    expect(wrapper.emitted('closed')).toHaveLength(1)
  })

  it('says why it closes, and stays when told to', async () => {
    const reasons: string[] = []
    let keep = true
    await dialog({
      open: true,
      closable: true,
      onClose: (event: DialogCloseEvent) => {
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
    expect(panel()).not.toBeNull()
    keep = false
    await press('Escape')
    expect(panel()).toBeNull()
  })

  it('ignores Escape when not dismissible', async () => {
    const wrapper = await dialog({ open: true, dismissible: false })
    await press('Escape')
    expect(panel()).not.toBeNull()
    expect(wrapper.emitted('close')).toBeUndefined()
  })

  it('shows a close button only when there are no actions, unless told otherwise', async () => {
    const actions = {
      actions: () => h(MButton, null, () => 'OK'),
    }
    const shown = async (props: object, slots = {}) => {
      const wrapper = await dialog({ open: true, ...props }, slots)
      const result = !!button('Close')
      wrapper.unmount()
      return result
    }
    expect(await shown({})).toBe(true)
    expect(await shown({}, actions)).toBe(false)
    expect(await shown({ closable: true }, actions)).toBe(true)
    expect(await shown({ closable: false })).toBe(false)
  })

  it('is named and described only by what is there', async () => {
    const wrapper = await dialog({ open: true, description: 'Text' })
    const text = (attr: string) => document.getElementById(panel()!.getAttribute(attr)!)?.textContent!.trim()
    expect(text('aria-labelledby')).toBe('Title')
    expect(text('aria-describedby')).toBe('Text')
    await wrapper.setProps({ description: undefined } as any)
    expect(panel()!.hasAttribute('aria-describedby')).toBe(false)
  })

  it('focuses the first field or action rather than the close button', async () => {
    await dialog({ open: true, closable: true }, {
      default: () => h('input', { id: 'first' }),
    })
    expect(document.activeElement!.id).toBe('first')
  })

  it('returns focus to the opener when nested dialogs close together', async () => {
    const outer = ref(false)
    const inner = ref(false)
    mount({
      render: () => [
        h('button', { id: 'opener' }),
        h(MDialog, {
          'title': 'Outer',
          'open': outer.value,
          'onUpdate:open': (value: boolean) => { outer.value = value },
        }, () => [
          h('input', { id: 'field' }),
          h(MDialog, {
            'title': 'Inner',
            'open': inner.value,
            'onUpdate:open': (value: boolean) => { inner.value = value },
          }),
        ]),
      ],
    }, withMuz({ disableAnimation: true }))
    document.getElementById('opener')!.focus()
    outer.value = true
    await settle()
    expect(document.activeElement!.id).toBe('field')
    inner.value = true
    await settle()
    inner.value = false
    await settle()
    expect(document.activeElement!.id).toBe('field')
    inner.value = true
    await settle()
    inner.value = false
    outer.value = false
    await settle()
    expect(document.activeElement!.id).toBe('opener')
  })

  it('passes attributes and classes to the panel', async () => {
    await dialog({
      'open': true,
      'class': 'max-w-3xl',
      'radius': 'sm',
      'data-test': 'x',
      'ui': { title: 'text-error', overlay: 'bg-scrim/50 backdrop-blur-none' },
    })
    expect(panel()!.dataset.test).toBe('x')
    expect(panel()!.classList).toContain('max-w-3xl')
    expect(panel()!.classList).not.toContain('max-w-120')
    expect(panel()!.classList).toContain('rounded-sm')
    expect(panel()!.querySelector('h2')!.classList).toContain('text-error')
    expect(document.querySelector('.backdrop-blur-none')!.className).not.toContain('overlay')
  })

  it('animates unless turned off, also by the provider', async () => {
    const animated = () => [
      ...panel()!.classList,
    ].some(name => name.includes('animate-'))
    const first = await dialog({ open: true, disableAnimation: undefined })
    expect(animated()).toBe(true)
    first.unmount()
    await dialog({ open: true, disableAnimation: undefined }, {}, { disableAnimation: true })
    expect(animated()).toBe(false)
    expect(panel()!.closest('[data-mz-motion]')!.getAttribute('data-mz-motion')).toBe('none')
  })

  it('keeps the providers it was written in', async () => {
    const scheme = ref<'dark' | 'light'>('dark')
    mount({
      render: () => h(MProvider, {
        theme: 'normal',
        tokens: { 'color-primary': 'red' },
      }, () =>
        h(MProvider, {
          scheme: scheme.value,
          defaults: {
            MButton: { size: 'lg' },
          },
        }, () =>
          h(MDialog, { open: true, title: 'T' }, () => h(MButton, { class: 'inside' }, () => 'B')))),
    }, withMuz())
    await settle()
    const inner = panel()!.closest('[data-mz-scheme]')!
    const outer = inner.parentElement!.closest<HTMLElement>('[data-mz-theme]')!
    expect(inner.getAttribute('data-mz-scheme')).toBe('dark')
    expect(outer.dataset.mzTheme).toBe('normal')
    expect(outer.style.getPropertyValue('--mz-color-primary')).toBe('red')
    expect(outer.parentElement).toBe(document.body)
    expect(document.querySelector('.inside')!.classList).toContain('h-10')
    const same = panel()
    scheme.value = 'light'
    await nextTick()
    expect(panel()).toBe(same)
    expect(panel()!.closest('[data-mz-scheme]')!.getAttribute('data-mz-scheme')).toBe('light')
  })

  it('does not take over what a component sets for its own parts', async () => {
    mount({
      render: () => h(MAlert, { variant: 'filled' }, {
        actions: () => [
          h(MButton, { class: 'in-alert' }, () => 'A'),
          h(MDialog, { open: true, title: 'T' }, {
            default: () => h(MButton, { class: 'in-dialog' }, () => 'B'),
            actions: () => h(MButton, { class: 'in-actions' }, () => 'C'),
          }),
        ],
      }),
    }, withMuz())
    await settle()
    const classes = (name: string) => [
      ...document.querySelector(`.${name}`)!.classList,
    ]
    expect(classes('in-alert')).toContain('tone-info')
    expect(classes('in-dialog')).toEqual(expect.arrayContaining(['tone-primary', 'bg-tone']))
    expect(classes('in-actions')).toContain('tone-primary')
    expect(classes('in-actions')).not.toContain('bg-tone')
    expect(panel()!.closest('[style*="--mz-color"]')).toBeNull()
  })

  it('renders its trigger on the server and hydrates without warnings', async () => {
    const App = {
      render: () => [
        h(MDialog, { title: 'Closed' }, {
          trigger: () => h(MButton, null, () => 'Open'),
        }),
        h(MDialog, { title: 'Initially open', open: true }),
      ],
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = await renderToString(server)
    expect(container.textContent).toContain('Open')
    expect(container.textContent).not.toContain('Initially')
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz({ syncRoot: false }))
    client.mount(container)
    await settle()
    expect(warnings).toEqual([])
    expect(panel()!.textContent).toContain('Initially open')
    client.unmount()
    container.remove()
  })
})
