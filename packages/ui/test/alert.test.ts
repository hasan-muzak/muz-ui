import type { AlertProps } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MAlert, MButton, MProvider } from '../src/runtime'

function withMuz(options = {}) {
  return {
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
  }
}

const ROOT = '[data-variant]'
const CLOSE = 'button[aria-label="Dismiss"]'

describe('mAlert', () => {
  it('renders title, description and the icon of its colour', () => {
    const wrapper = mount(MAlert, {
      props: { color: 'success', title: 'Saved', description: 'All good.' },
      ...withMuz(),
    })
    expect(wrapper.find('[data-mz-icon]').text()).toBe('check_circle')
    expect(wrapper.text()).toContain('Saved')
    expect(wrapper.text()).toContain('All good.')
    expect(wrapper.find(ROOT).classes()).toEqual(expect.arrayContaining(['tone-success', 'bg-tone-tint']))
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('takes a custom icon, and none with `false`', () => {
    expect(mount(MAlert, {
      props: { icon: 'rocket_launch' },
      ...withMuz(),
    }).find('[data-mz-icon]').text()).toBe('rocket_launch')
    expect(mount(MAlert, {
      props: { icon: false },
      ...withMuz(),
    }).find('[data-mz-icon]').exists()).toBe(false)
  })

  it('announces by severity unless told otherwise', () => {
    const role = (props: AlertProps) => mount(MAlert, {
      props,
      ...withMuz(),
    }).find(ROOT).attributes('role')
    expect(role({})).toBe('status')
    expect(role({ color: 'error' })).toBe('alert')
    expect(role({ color: 'error', live: 'off' })).toBe('note')
    expect(role({ live: 'assertive' })).toBe('alert')
  })

  it('closes on its own without v-model and reports it', async () => {
    const wrapper = mount(MAlert, {
      props: { closable: true },
      ...withMuz(),
    })
    await wrapper.find(CLOSE).trigger('click')
    expect(wrapper.find(ROOT).exists()).toBe(false)
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.emitted('update:open')).toEqual([
      [false],
    ])
  })

  it('emits `closed` after leaving', async () => {
    const wrapper = mount(MAlert, {
      props: { closable: true },
      ...withMuz(),
      attachTo: document.body,
    })
    await wrapper.find(CLOSE).trigger('click')
    await wrapper.findComponent({ name: 'transition' }).vm.$emit('after-leave')
    expect(wrapper.emitted('closed')).toHaveLength(1)
    wrapper.unmount()
  })

  it('follows v-model:open and can be reopened', async () => {
    const open = ref(true)
    const wrapper = mount(() => h(MAlert, {
      'closable': true,
      'open': open.value,
      'onUpdate:open': (value: boolean) => {
        open.value = value
      },
    }), withMuz())
    await wrapper.find(CLOSE).trigger('click')
    expect(open.value).toBe(false)
    expect(wrapper.find(ROOT).exists()).toBe(false)
    open.value = true
    await nextTick()
    expect(wrapper.find(ROOT).exists()).toBe(true)
  })

  it('stays open when the close event is prevented', async () => {
    const wrapper = mount(MAlert, {
      props: {
        closable: true,
        onClose: (event: Event) => event.preventDefault(),
      },
      ...withMuz(),
    })
    await wrapper.find(CLOSE).trigger('click')
    expect(wrapper.find(ROOT).exists()).toBe(true)
    expect(wrapper.emitted('update:open')).toBeUndefined()
  })

  it('passes `close` to the actions and close slots', async () => {
    for (const name of ['actions', 'close']) {
      const wrapper = mount(MAlert, {
        slots: {
          [name]: ({ close }: { close: () => void }) => h(MButton, { id: 'x', onClick: close }, () => 'Got it'),
        },
        ...withMuz(),
      })
      await wrapper.find('#x').trigger('click')
      expect(wrapper.find(ROOT).exists(), name).toBe(false)
    }
  })

  it('gives buttons inside a fitting size, colour and variant, which props override', () => {
    const wrapper = mount(MAlert, {
      props: { color: 'error', layout: 'inline' },
      slots: {
        actions: () => [
          h(MButton, { id: 'a' }),
          h(MButton, { id: 'b', variant: 'filled', size: 'lg' }),
        ],
      },
      ...withMuz({
        defaults: {
          MButton: { size: 'lg' },
        },
      }),
    })
    expect(wrapper.find('#a').classes()).toEqual(expect.arrayContaining(['tone-error', 'h-7', 'text-tone']))
    expect(wrapper.find('#b').classes()).toEqual(expect.arrayContaining(['bg-tone', 'h-10']))
  })

  it('remaps the accent for contents of a filled alert', () => {
    const html = mount(MAlert, {
      props: { variant: 'filled', color: 'error' },
      ...withMuz(),
    }).html()
    expect(html).toContain('--mz-color-error: var(--mz-on-tone)')
    expect(mount(MAlert, {
      props: { variant: 'outlined' },
      ...withMuz(),
    }).html()).not.toContain('--mz-color-')
  })

  it('merges class and ui, passes attributes to the root, and follows theme and defaults', () => {
    const wrapper = mount(() => h(MProvider, {
      theme: 'normal',
      defaults: {
        MAlert: { closable: true, closeLabel: 'Kapat' },
      },
    }, () => h(MAlert, {
      id: 'x',
      title: 'T',
      class: 'rounded-none',
      ui: { title: 'text-lg' },
    })), withMuz())
    const root = wrapper.find('#x')
    expect(root.classes()).toContain('rounded-none')
    expect(root.classes()).not.toContain('rounded-md')
    expect(root.classes()).toContain('border-tone/25')
    expect(wrapper.find('.text-lg').text()).toBe('T')
    expect(wrapper.find('button').attributes('aria-label')).toBe('Kapat')
  })

  it('takes a radius, also as a banner', () => {
    const classes = (props: AlertProps) => mount(MAlert, {
      props,
      ...withMuz(),
    }).find(ROOT).classes()
    expect(classes({ radius: 'xl' })).toContain('rounded-xl')
    expect(classes({ radius: 'xl' })).not.toContain('rounded-md')
    expect(classes({ banner: true })).toContain('rounded-none')
    expect(classes({ banner: true, radius: 'sm' })).toContain('rounded-sm')
  })

  it('renders on the server and hydrates without warnings', async () => {
    const App = {
      render: () => [
        h(MAlert, {
          title: 'Hi',
          closable: true,
          variant: 'filled',
          class: 'mb-2',
        }, {
          default: () => 'Body',
          actions: () => h(MButton, null, () => 'Go'),
        }),
        h(MAlert, { title: 'Hidden', open: false }),
      ],
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.textContent).toContain('Body')
    expect(container.textContent).not.toContain('Hidden')
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
  })
})
