import type { AccordionProps } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MAccordion, MAccordionItem, MRipple } from '../src/runtime'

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

const items = [
  { value: 'a', title: 'A', content: 'Panel A' },
  { value: 'b', title: 'B', content: 'Panel B' },
  {
    value: 'c',
    title: 'C',
    content: 'Panel C',
    disabled: true,
  },
]

type Props = AccordionProps & { modelValue?: string | string[] }

function accordion(props: Props = {}, options = {}, slots = {}) {
  const wrapper = mount(MAccordion, {
    props: { items, ...props } as any,
    slots,
    ...withMuz(options),
  })
  const triggers = () => wrapper.findAll('button[aria-expanded]')
  return {
    wrapper,
    triggers,
    open: () => triggers().filter(trigger => trigger.attributes('aria-expanded') === 'true').map(trigger => trigger.text().charAt(0)).join(''),
    click: async (index: number) => {
      await triggers()[index]!.trigger('click')
      await nextTick()
    },
  }
}

describe('mAccordion', () => {
  it('opens one item at a time and closes it again, without v-model', async () => {
    const { open, click, wrapper } = accordion()
    expect(open()).toBe('')
    await click(0)
    expect(open()).toBe('A')
    await click(1)
    expect(open()).toBe('B')
    await click(1)
    expect(open()).toBe('')
    expect(wrapper.emitted('update:modelValue')).toEqual([
      ['a'],
      ['b'],
      [undefined],
    ])
  })

  it('opens several with `multiple` and reports an array', async () => {
    const { open, click, wrapper } = accordion({ multiple: true })
    await click(0)
    await click(1)
    expect(open()).toBe('AB')
    await click(0)
    expect(open()).toBe('B')
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([
      ['b'],
    ])
  })

  it('follows v-model, including back to nothing', async () => {
    const model = ref<string | undefined>('a')
    const wrapper = mount({
      render: () => h(MAccordion as any, {
        items,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: string | undefined) => { model.value = value },
      }),
    }, withMuz())
    const expanded = () => wrapper.findAll('button').map(button => button.attributes('aria-expanded'))
    expect(expanded()).toEqual(['true', 'false', 'false'])
    model.value = 'b'
    await nextTick()
    expect(expanded()).toEqual(['false', 'true', 'false'])
    model.value = undefined
    await nextTick()
    expect(expanded()).toEqual(['false', 'false', 'false'])
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(model.value).toBe('a')
  })

  it('keeps one item open with `collapsible` off, and says so', async () => {
    const { open, click, triggers } = accordion({ collapsible: false, modelValue: 'a' })
    expect(triggers()[0]!.attributes('aria-disabled')).toBe('true')
    await click(0)
    expect(open()).toBe('A')
    await click(1)
    expect(open()).toBe('B')
    expect(triggers()[0]!.attributes('aria-disabled')).toBeUndefined()
    expect(triggers()[1]!.attributes('aria-disabled')).toBe('true')
  })

  it('keeps its state when `collapsible` changes', async () => {
    const { wrapper, open, click } = accordion()
    await click(1)
    await wrapper.setProps({ collapsible: false } as any)
    expect(open()).toBe('B')
    await click(1)
    expect(open()).toBe('B')
  })

  it('disables single items or all of them', async () => {
    const one = accordion()
    expect(one.triggers().map(trigger => 'disabled' in trigger.attributes())).toEqual([false, false, true])
    const all = accordion({ disabled: true })
    expect(all.triggers().every(trigger => 'disabled' in trigger.attributes())).toBe(true)
  })

  it('connects headings, triggers and panels', async () => {
    const { wrapper, triggers } = accordion({ headingLevel: 2, modelValue: 'a' })
    expect(wrapper.findAll('h2')).toHaveLength(3)
    await nextTick()
    const trigger = triggers()[0]!
    const panel = wrapper.find('[role="region"]')
    expect(trigger.attributes('aria-controls')).toBe(panel.attributes('id'))
    expect(panel.attributes('aria-labelledby')).toBe(trigger.attributes('id'))
  })

  it('moves between headings with the arrow keys', async () => {
    const { triggers } = accordion()
    ;(triggers()[0]!.element as HTMLElement).focus()
    await triggers()[0]!.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(triggers()[1]!.element)
  })

  it('keeps closed panels in the page unless told otherwise', () => {
    expect(accordion().wrapper.text()).toContain('Panel A')
    expect(accordion({ unmountOnHide: true }).wrapper.text()).not.toContain('Panel A')
  })

  it('passes item, index and state to the slots, and keeps actions out of the trigger', () => {
    const { wrapper, triggers } = accordion({ modelValue: 'b' }, {}, {
      trailing: ({ item, index, open }: any) => `${item.value}${index}${open}`,
      actions: () => h('a', { class: 'act' }, 'Edit'),
    })
    expect(triggers()[1]!.text()).toContain('b1true')
    expect(wrapper.findAll('.act')).toHaveLength(3)
    expect(wrapper.find('button .act').exists()).toBe(false)
  })

  it('takes items as children, without values', async () => {
    const wrapper = mount(MAccordion, {
      slots: {
        default: () => [
          h(MAccordionItem, { title: 'One' }, () => 'First'),
          h(MAccordionItem, { title: 'Two' }, () => 'Second'),
        ],
      },
      ...withMuz(),
    })
    const buttons = wrapper.findAll('button')
    await buttons[1]!.trigger('click')
    expect(buttons.map(button => button.attributes('aria-expanded'))).toEqual(['false', 'true'])
  })

  it('shows, swaps or removes the indicator', () => {
    const icons = (props: Props) => accordion({ modelValue: 'a', ...props }).wrapper.findAll('[data-mz-icon]').map(icon => icon.text())
    expect(icons({})).toEqual(['expand_more', 'expand_more', 'expand_more'])
    expect(icons({ indicator: 'add', indicatorOpen: 'remove' })).toEqual(['remove', 'add', 'add'])
    expect(icons({ indicator: false })).toEqual([])
  })

  it('merges `ui` of the accordion, then of the item', () => {
    const wrapper = mount(MAccordion, {
      props: {
        ui: { title: 'font-bold' },
        radius: 'lg',
        class: 'mt-4',
      },
      slots: {
        default: () => [
          h(MAccordionItem, { title: 'One' }),
          h(MAccordionItem, {
            title: 'Two',
            ui: { title: 'font-normal' },
          }),
        ],
      },
      ...withMuz(),
    })
    expect(wrapper.find('[data-variant]').classes()).toEqual(expect.arrayContaining(['rounded-lg', 'mt-4']))
    expect(wrapper.find('[data-variant]').classes()).not.toContain('rounded-md')
    expect(wrapper.find('.font-bold').text()).toBe('One')
    expect(wrapper.find('.font-normal').text()).toBe('Two')
  })

  it('hands its corners down to every trigger', () => {
    const { wrapper, triggers } = accordion({ separated: true })
    const root = wrapper.find('[data-variant]').element
    for (const trigger of triggers()) {
      for (let element = trigger.element as Element; element !== root; element = element.parentElement!)
        expect(element.classList).toContain('rounded-[inherit]')
    }
  })

  it('turns animations off for the accordion, one item, and what is inside', () => {
    const animated = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('[role="region"]').map(panel => panel.classes().some(name => name.includes('animate-')))
    expect(animated(accordion().wrapper)).toEqual([true, true, true])
    expect(animated(accordion({ disableAnimation: true }).wrapper)).toEqual([false, false, false])
    expect(animated(accordion({}, { disableAnimation: true }).wrapper)).toEqual([false, false, false])
    const wrapper = mount(MAccordion, {
      props: { disableAnimation: true },
      slots: {
        default: () => [
          h(MAccordionItem, { title: 'One' }, () => h('i', [
            h(MRipple),
          ])),
          h(MAccordionItem, { title: 'Two', disableAnimation: false }, () => h('i', [
            h(MRipple),
          ])),
        ],
      },
      ...withMuz(),
    })
    expect(animated(wrapper)).toEqual([false, true])
    expect(wrapper.findAll('i [data-mz-ripple]').map(ripple => ripple.find('span').exists())).toEqual([false, true])
  })

  it('refuses an item outside an accordion', () => {
    expect(() => mount(MAccordionItem, withMuz())).toThrow('inside MAccordion')
  })

  it('renders on the server and hydrates without warnings', async () => {
    const App = {
      render: () => [
        h(MAccordion as any, { items, modelValue: 'a' }),
        h(MAccordion, { unmountOnHide: true }, () => h(MAccordionItem, { title: 'One' }, () => 'Gone')),
      ],
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.textContent).toContain('Panel B')
    // Lets the browser's find-in-page reach closed panels. The test DOM only knows `hidden` as a boolean.
    expect(container.innerHTML).toContain('hidden="until-found"')
    expect(container.textContent).not.toContain('Gone')
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz({ syncRoot: false }))
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
  })
})
