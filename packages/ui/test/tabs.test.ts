import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MRipple, MTab, MTabPanel, MTabs } from '../src/runtime'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const items = [
  { value: 'a', label: 'A', content: 'Panel A' },
  { value: 'b', label: 'B', content: 'Panel B' },
  {
    value: 'c',
    label: 'C',
    content: 'Panel C',
    disabled: true,
  },
]
function tabs(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>('[role="tab"]'),
  ]
}
const selected = (): (string | undefined)[] => tabs().filter(el => el.ariaSelected === 'true' || el.getAttribute('aria-selected') === 'true').map(el => el.textContent?.trim())
function panels(): string[] {
  return [
    ...document.querySelectorAll<HTMLElement>('[role="tabpanel"]'),
  ].map(el => el.textContent!.trim())
}

async function select(index: number): Promise<void> {
  tabs()[index]!.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0 }))
  await nextTick()
}

describe('mTabs', () => {
  it('selects the first tab, connects it to its panel and follows a press', async () => {
    const wrapper = mount(MTabs, {
      props: { items },
      attrs: { 'aria-label': 'Things' },
      ...withMuz(),
    })
    await nextTick()
    expect(wrapper.get('[role="tablist"]').attributes('aria-label')).toBe('Things')
    expect(wrapper.element.getAttribute('aria-label')).toBeNull()
    expect(selected()).toEqual(['A'])
    expect(document.getElementById(tabs()[0]!.getAttribute('aria-controls')!)!.textContent).toContain('Panel A')
    await select(1)
    expect(selected()).toEqual(['B'])
    expect(wrapper.emitted('update:modelValue')).toEqual([
      ['b'],
    ])
    await select(2)
    expect(selected()).toEqual(['B'])
  })

  it('finds the first tab in the slot that can be selected', async () => {
    const warn = vi.spyOn(console, 'warn')
    mount(MTabs, {
      slots: {
        default: () => [
          h(MTab, { value: 1, label: 'One', disabled: true }),
          h(MTab, { value: 2, label: 'Two' }),
        ],
        panels: () => [
          h(MTabPanel, { value: 1 }, () => 'First'),
          h(MTabPanel, { value: 2 }, () => 'Second'),
        ],
      },
      ...withMuz(),
    })
    await nextTick()
    expect(selected()).toEqual(['Two'])
    expect(panels()).toEqual(['', 'Second'])
    expect(warn).not.toHaveBeenCalled()
  })

  it('selects another first tab when the tabs change', async () => {
    const names = ref(['x', 'y'])
    const warn = vi.spyOn(console, 'warn')
    mount(defineComponent(() => () => h(MTabs, null, {
      default: () => names.value.map(name => h(MTab, { key: name, value: name, label: name })),
    })), withMuz())
    await nextTick()
    expect(selected()).toEqual(['x'])
    names.value = ['y']
    await nextTick()
    await nextTick()
    expect(selected()).toEqual(['y'])
    expect(warn).not.toHaveBeenCalled()
  })

  it('finds a tab inside a component of the app', async () => {
    const Own = defineComponent(() => () => h(MTab, { value: 'own', label: 'Own' }))
    mount(MTabs, {
      slots: {
        default: () => h(Own),
      },
      ...withMuz(),
    })
    await nextTick()
    expect(selected()).toEqual(['Own'])
  })

  it('follows the model, and a parent that refuses', async () => {
    const value = ref('b')
    mount(defineComponent(() => () => h(MTabs, {
      items,
      'modelValue': value.value,
      'onUpdate:modelValue': () => {},
    })), withMuz())
    await nextTick()
    expect(selected()).toEqual(['B'])
    await select(0)
    expect(selected()).toEqual(['B'])
    value.value = 'a'
    await nextTick()
    expect(selected()).toEqual(['A'])
  })

  it.each([
    [
      'active',
      ['Panel A', '', ''],
      ['', 'Panel B', ''],
    ],
    [
      'visited',
      ['Panel A', '', ''],
      ['Panel A', 'Panel B', ''],
    ],
    [
      'all',
      ['Panel A', 'Panel B', 'Panel C'],
      ['Panel A', 'Panel B', 'Panel C'],
    ],
  ] as const)('keeps the right panels with mount="%s"', async (mode, before, after) => {
    mount(MTabs, {
      props: { items, mount: mode },
      ...withMuz(),
    })
    await nextTick()
    expect(panels()).toEqual(before)
    await select(1)
    expect(panels()).toEqual(after)
  })

  it.each([
    [
      'primary',
      'horizontal',
      'rounded-t-lg',
      true,
    ],
    [
      'secondary',
      'vertical',
      'rounded-s-lg',
      true,
    ],
    [
      'tonal',
      'horizontal',
      'rounded-lg',
      false,
    ],
    [
      'segmented',
      'horizontal',
      'rounded-lg',
      false,
    ],
  ] as const)('rounds %s %s tabs, with a state layer only on a line', (variant, orientation, corner, layer) => {
    const wrapper = mount(MTabs, {
      props: {
        items,
        variant,
        orientation,
        radius: 'lg',
      },
      ...withMuz(),
    })
    const tab = wrapper.get('[role="tab"]')
    expect(tab.classes().filter(name => name.startsWith('rounded'))).toEqual([corner])
    expect(wrapper.findComponent(MRipple).exists()).toBe(layer)
    if (layer) {
      expect(mount(MTabs, {
        props: { items, variant, orientation },
        ...withMuz(),
      }).get('[role="tab"]').attributes('class')).not.toContain('rounded')
    }
  })

  it('has no background when plain', () => {
    const wrapper = mount(MTabs, {
      props: { items, plain: true },
      ...withMuz(),
    })
    expect(wrapper.findComponent(MRipple).exists()).toBe(false)
    expect(wrapper.find('[data-mz-indicator]').exists()).toBe(true)
  })

  it('is navigation when the tabs are links', () => {
    const wrapper = mount(MTabs, {
      props: {
        items: [
          { label: 'A', href: '#a', active: true },
          { label: 'B', href: '#b' },
          { label: 'C', href: '#c', disabled: true },
        ],
      },
      attrs: { 'aria-label': 'Pages' },
      ...withMuz(),
    })
    expect(wrapper.get('nav').attributes('aria-label')).toBe('Pages')
    expect(wrapper.find('[role]').exists()).toBe(false)
    expect(wrapper.findAll('a').map(a => [
      a.attributes('href'),
      a.attributes('aria-current'),
    ])).toEqual([
      ['#a', 'page'],
      ['#b', undefined],
      [undefined, undefined],
    ])
  })

  it('renders the selected tab and its panel on the server', async () => {
    const html = await renderToString(createSSRApp(() => h(MTabs, null, {
      default: () => [
        h(MTab, { value: 'a', label: 'A' }),
        h(MTab, { value: 'b', label: 'B' }),
      ],
      panels: () => [
        h(MTabPanel, { value: 'a' }, () => 'Panel A'),
        h(MTabPanel, { value: 'b' }, () => 'Panel B'),
      ],
    })).use(createMuz()))
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1)
    expect(html).toContain('Panel A')
    expect(html).not.toContain('Panel B')
  })
})
