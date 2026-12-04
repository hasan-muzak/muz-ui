import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MBadge, MButton, MCheckbox, MCheckboxGroup, MProvider, MRadio, MRadioGroup, MSwitch } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

type Inputs = HTMLInputElement[]
function inputs(): Inputs {
  return [
    ...document.querySelectorAll('input'),
  ]
}
function states() {
  return inputs().map(input => input.indeterminate
    ? '-'
    : input.checked
      ? 'x'
      : 'o').join('')
}

async function click(index: number) {
  inputs()[index]!.click()
  await settle()
}

const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
  { value: 'c', label: 'C' },
]

/** A parent with `v-model`, as an app has. */
function bound<T>(component: any, initial: T, props: object = {}, slots: any = undefined) {
  const model = ref(initial)
  const wrapper = mount({
    render: () => h(component, {
      ...props,
      'modelValue': model.value,
      'onUpdate:modelValue': (value: T) => {
        model.value = value as any
      },
    }, slots),
  }, withMuz())
  return { model, wrapper }
}

describe('mBadge', () => {
  it('renders text, icon and dot in both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = mount(MBadge, {
        props: {
          label: 'Active',
          dot: true,
          icon: 'bolt',
          color: 'success',
          radius: 'sm',
        },
        ...withMuz({ theme }),
      })
      expect(wrapper.text()).toBe('boltActive')
      expect(wrapper.classes()).toEqual(expect.arrayContaining(['tone-success', 'rounded-sm']))
      expect(wrapper.classes()).not.toContain('rounded-pill')
      wrapper.unmount()
    }
  })
})

describe('mCheckbox', () => {
  it('toggles without a model and with one', async () => {
    const wrapper = mount(MCheckbox, {
      props: { label: 'News' },
      ...withMuz(),
    })
    expect(wrapper.attributes('data-state')).toBe('unchecked')
    await click(0)
    expect(wrapper.attributes('data-state')).toBe('checked')
    expect(wrapper.emitted('update:modelValue')).toEqual([
      [true],
    ])
    wrapper.unmount()

    const { model } = bound(MCheckbox, true)
    expect(states()).toBe('x')
    await click(0)
    expect(model.value).toBe(false)
    model.value = true
    await nextTick()
    expect(states()).toBe('x')
  })

  it('goes back when the parent does not accept the change', async () => {
    mount({
      render: () => h(MCheckbox, {
        'modelValue': false,
        'onUpdate:modelValue': () => {},
      }),
    }, withMuz())
    await click(0)
    expect(states()).toBe('o')
  })

  it('adds its value to a list', async () => {
    const list = ref<number[]>([2])
    mount({
      render: () => [1, 2, 3].map(value => h(MCheckbox, {
        value,
        'modelValue': list.value,
        'onUpdate:modelValue': (next: any) => { list.value = next },
      })),
    }, withMuz())
    expect(states()).toBe('oxo')
    await click(2)
    await click(1)
    expect(list.value).toEqual([3])
  })

  it('shows a dash until it is clicked', async () => {
    const wrapper = mount(MCheckbox, {
      props: { indeterminate: true },
      ...withMuz(),
    })
    expect(states()).toBe('-')
    expect(wrapper.attributes('data-state')).toBe('indeterminate')
    await click(0)
    expect(states()).toBe('x')
    expect(wrapper.emitted('update:indeterminate')).toEqual([
      [false],
    ])
    expect(wrapper.emitted('update:modelValue')).toEqual([
      [true],
    ])
  })

  it('is named by its label and described by the rest', async () => {
    mount(MCheckbox, {
      props: {
        label: 'Backups',
        sublabel: '(daily)',
        badge: 'New',
        description: 'Kept for a week.',
        error: 'Pick one.',
        required: true,
      },
      attrs: { 'aria-describedby': 'mine', 'data-test': 'x' },
      ...withMuz(),
    })
    const input = inputs()[0]!
    expect(input.dataset.test).toBe('x')
    expect(input.required).toBe(true)
    expect(input.getAttribute('aria-invalid')).toBe('true')
    const label = input.labels![0]!
    expect(label.textContent!.replace(/\s+/g, ' ').trim()).toBe('Backups* (daily) New')
    const ids = input.getAttribute('aria-describedby')!.split(' ')
    expect(ids[0]).toBe('mine')
    expect(ids.slice(1).map(id => document.getElementById(id)!.textContent!.trim())).toEqual(['Kept for a week.', 'errorPick one.'])
    label.click()
    await settle()
    expect(states()).toBe('x')
  })

  it('does not change from its links and buttons', async () => {
    const onClick = vi.fn()
    const wrapper = mount(MCheckbox, {
      props: { label: 'A' },
      slots: {
        actions: () => h(MButton, { onClick }, () => 'More'),
        badge: () => h(MBadge, { label: 'New', color: 'success' }),
      },
      ...withMuz(),
    })
    await wrapper.find('button').trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
    expect(states()).toBe('o')
    // Fitting defaults from the checkbox.
    expect(wrapper.find('button').attributes('class')).toContain('h-7')
    expect(wrapper.find('[data-variant="tonal"]').classes()).toContain('h-4')
  })

  it('renders no text parts without text', () => {
    const wrapper = mount(MCheckbox, {
      attrs: { 'aria-label': 'Select row 1' },
      ...withMuz(),
    })
    expect(wrapper.find('label').exists()).toBe(false)
    expect(inputs()[0]!.getAttribute('aria-label')).toBe('Select row 1')
  })

  it('merges `class`, `ui`, `radius` and card settings', () => {
    for (const theme of ['material', 'normal'] as const) {
      const plain = mount(MCheckbox, {
        props: {
          radius: 'full',
          class: 'gap-9',
          ui: { input: 'cursor-help' },
          elevation: 3,
        },
        ...withMuz({ theme }),
      })
      expect(plain.classes()).toContain('gap-9')
      expect(plain.classes()).not.toContain('shadow-elevation-3')
      expect(plain.find('input').classes()).not.toContain('cursor-pointer')
      expect(plain.find('input + span').classes()).toContain('rounded-pill')
      plain.unmount()

      const card = mount(MCheckbox, {
        props: {
          variant: 'card',
          radius: 'xl',
          elevation: 3,
          bordered: false,
        },
        ...withMuz({ theme }),
      })
      expect(card.classes()).toEqual(expect.arrayContaining(['rounded-xl', 'shadow-elevation-3', 'border-0']))
      card.unmount()
    }
  })

  it('takes part in a form, including reset', async () => {
    const news = ref(true)
    const wrapper = mount({
      render: () => h('form', [
        h(MCheckbox, {
          'name': 'news',
          'value': 'weekly',
          'modelValue': news.value,
          'onUpdate:modelValue': (value: any) => { news.value = value },
        }),
      ]),
    }, withMuz())
    const form = wrapper.element as HTMLFormElement
    expect([
      ...new FormData(form).entries(),
    ]).toEqual([
      ['news', 'weekly'],
    ])
    await click(0)
    expect(news.value).toBe(false)
    expect([
      ...new FormData(form).entries(),
    ]).toEqual([])
    form.reset()
    await settle()
    expect(news.value).toBe(true)
    expect(states()).toBe('x')
  })
})

describe('mCheckboxGroup', () => {
  it('keeps a list, from options or from the slot', async () => {
    const { model, wrapper } = bound(MCheckboxGroup, ['b'], { options, label: 'Letters' })
    const group = document.querySelector('[role="group"]')!
    expect(document.getElementById(group.getAttribute('aria-labelledby')!)!.textContent).toContain('Letters')
    expect(states()).toBe('oxo')
    await click(0)
    expect(model.value).toEqual(['b', 'a'])
    await click(1)
    expect(model.value).toEqual(['a'])
    wrapper.unmount()

    const slotted = bound(MCheckboxGroup, [2], {}, {
      default: () => [1, 2].map(value => h(MCheckbox, { value })),
    })
    expect(states()).toBe('ox')
    await click(0)
    expect(slotted.model.value).toEqual([2, 1])
  })

  it('adds up changes made before the parent renders', async () => {
    const { model } = bound(MCheckboxGroup, [] as string[], { options })
    inputs()[0]!.click()
    inputs()[2]!.click()
    await settle()
    expect(model.value).toEqual(['a', 'c'])
    expect(states()).toBe('xox')
  })

  it('checks everything that can be changed', async () => {
    const { model } = bound(MCheckboxGroup, ['locked', 'other'], {
      selectAll: 'All',
      options: [
        ...options,
        {
          value: 'locked',
          label: 'L',
          disabled: true,
        },
      ],
    })
    expect(states()).toBe('oooox')
    await click(1)
    expect(states()).toBe('-xoox')
    await click(0)
    expect(model.value).toEqual(['locked', 'other', 'a', 'b', 'c'])
    expect(states()).toBe('xxxxx')
    await click(0)
    expect(model.value).toEqual(['locked', 'other'])
    expect(states()).toBe('oooox')
  })

  it('stops at `max`', async () => {
    bound(MCheckboxGroup, ['a'], { options, max: 2, selectAll: 'All' })
    expect(inputs()).toHaveLength(3)
    await click(1)
    expect(inputs().map(input => input.disabled)).toEqual([false, false, true])
    await click(0)
    expect(inputs().some(input => input.disabled)).toBe(false)
  })

  it('is valid with one checked when required', async () => {
    bound(MCheckboxGroup, [] as string[], { options, required: true })
    expect(inputs().every(input => input.required)).toBe(true)
    await click(1)
    expect(inputs().some(input => input.required)).toBe(false)
  })

  it('hands its look down, and a checkbox can differ', () => {
    const wrapper = mount(MCheckboxGroup, {
      props: { color: 'success', error: 'x' },
      slots: {
        default: () => [
          h(MCheckbox, { id: 'one' }),
          h(MCheckbox, { id: 'two', variant: 'card' }),
        ],
      },
      ...withMuz({
        defaults: {
          MCheckbox: { size: 'lg', color: 'info' },
        },
      }),
    })
    // Invalid, so in the error colour, and the size set by the app survives.
    expect(wrapper.find('div:has(> #one)').classes()).toEqual(expect.arrayContaining(['tone-error', 'text-base/6']))
    expect(wrapper.find('div:has(> #two)').classes()).toContain('rounded-md')
  })

  it('leaves a checkbox with its own model alone', async () => {
    const own = ref(false)
    const { model } = bound(MCheckboxGroup, ['a'], {}, {
      default: () => [
        h(MCheckbox, { value: 'a' }),
        h(MCheckbox, {
          'modelValue': own.value,
          'onUpdate:modelValue': (value: any) => { own.value = value },
        }),
      ],
    })
    await click(1)
    expect(own.value).toBe(true)
    expect(model.value).toEqual(['a'])
  })

  it('goes back to its first value with the form', async () => {
    const model = ref(['a'])
    const wrapper = mount({
      render: () => h('form', [
        h(MCheckboxGroup, {
          options,
          'name': 'l',
          'modelValue': model.value,
          'onUpdate:modelValue': (value: any) => { model.value = value },
        }),
      ]),
    }, withMuz())
    await click(0)
    await click(1)
    await click(2)
    const form = wrapper.element as HTMLFormElement
    expect(new FormData(form).getAll('l')).toEqual(['b', 'c'])
    form.reset()
    await settle()
    expect(model.value).toEqual(['a'])
    expect(states()).toBe('xoo')
  })
})

describe('mRadioGroup', () => {
  it('selects one, with a shared name of its own', async () => {
    const { model } = bound(MRadioGroup, 'a' as string | undefined, { options, label: 'Letter', required: true })
    const names = new Set(inputs().map(input => input.name))
    expect(names.size).toBe(1)
    expect([...names][0]).toBeTruthy()
    expect(document.querySelector('[role="radiogroup"]')!.getAttribute('aria-required')).toBe('true')
    expect(states()).toBe('xoo')
    await click(2)
    expect(model.value).toBe('c')
    expect(states()).toBe('oox')
    model.value = undefined
    await nextTick()
    expect(states()).toBe('ooo')
  })

  it('accepts `false`, `0` and an empty string as values', async () => {
    const { model } = bound<any>(MRadioGroup, undefined, {
      options: [
        { value: false, label: 'No' },
        { value: 0, label: 'Zero' },
        { value: '', label: 'Empty' },
      ],
    })
    expect(states()).toBe('ooo')
    for (const [index, value] of [false, 0, ''].entries()) {
      await click(index)
      expect(model.value).toBe(value)
    }
  })

  it('goes back when the parent does not accept the change', async () => {
    mount({
      render: () => h(MRadioGroup, {
        options,
        'modelValue': 'a',
        'onUpdate:modelValue': () => {},
      }),
    }, withMuz())
    await click(1)
    expect(states()).toBe('xoo')
  })

  it('gives slots the option', () => {
    const wrapper = mount(MRadioGroup, {
      props: {
        options: [
          { value: 'a', label: 'A', price: 9 },
        ],
      },
      slots: {
        optionLabel: ({ option }: any) => `${option.label} costs ${option.price}`,
        optionActions: ({ index }: any) => h('a', { href: '#' }, `More ${index}`),
      },
      ...withMuz(),
    })
    expect(wrapper.find('label').text()).toBe('A costs 9')
    expect(wrapper.find('a').text()).toBe('More 0')
  })

  it('works without a group', async () => {
    const model = ref('a')
    mount({
      render: () => ['a', 'b'].map(value => h(MRadio, {
        value,
        'name': 'x',
        'modelValue': model.value,
        'onUpdate:modelValue': (next: any) => { model.value = next },
      })),
    }, withMuz())
    await click(1)
    expect(model.value).toBe('b')
    expect(states()).toBe('ox')
  })
})

describe('mSwitch', () => {
  it('is a switch, with icons and text inside', async () => {
    const { model, wrapper } = bound(MSwitch, false, {
      label: 'Backups',
      checkedIcon: 'check',
      uncheckedIcon: 'close',
      checkedText: 'ON',
      uncheckedText: 'OFF',
    })
    const input = inputs()[0]!
    expect(input.getAttribute('role')).toBe('switch')
    expect(input.labels![0]!.textContent!.trim()).toBe('Backups')
    expect(wrapper.find('[data-mz-control]').text()).toBe('ONOFFcheckclose')
    await click(0)
    expect(model.value).toBe(true)
    expect(wrapper.attributes('data-state')).toBe('checked')
  })

  it('has a thin track, without text', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = mount(MSwitch, {
        props: { track: 'thin', checkedText: 'ON', checkedIcon: 'check' },
        ...withMuz({ theme, ripple: 'wave' }),
      })
      const control = wrapper.find('[data-mz-control]')
      expect(control.text()).toBe('check')
      expect(control.classes()).toContain('before:inset-x-px')
      expect(control.find('[data-mz-ripple]').exists()).toBe(true)
      expect(control.classes().filter(name => name.startsWith('bg-'))).toEqual(['bg-transparent'])
      wrapper.unmount()
    }
  })

  it('gives the thumb slot its state', async () => {
    mount(MSwitch, {
      slots: {
        thumb: ({ checked }: any) => h('i', String(checked)),
      },
      ...withMuz(),
    })
    expect(document.querySelector('i')!.textContent).toBe('false')
    await click(0)
    expect(document.querySelector('i')!.textContent).toBe('true')
  })

  it('takes part in a form, including reset', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(MSwitch, { name: 'a' }),
      ]),
    }, withMuz())
    const form = wrapper.element as HTMLFormElement
    await click(0)
    expect(new FormData(form).get('a')).toBe('on')
    form.reset()
    await settle()
    expect(wrapper.find('[data-state]').attributes('data-state')).toBe('unchecked')
  })

  it('rounds the track with `radius`', () => {
    const wrapper = mount(MSwitch, {
      props: { radius: 'sm' },
      ...withMuz(),
    })
    const track = wrapper.find('[data-mz-control]').classes()
    expect(track).toContain('rounded-sm')
    expect(track).not.toContain('rounded-pill')
  })
})

describe('size of the control', () => {
  it('follows `size`, or `controlSize` without changing the text', () => {
    for (const [component, theme] of [
      [MCheckbox, 'material'],
      [MRadio, 'normal'],
      [MSwitch, 'material'],
    ] as const) {
      const classes = (props: object) => {
        const wrapper = mount(component as any, {
          props,
          ...withMuz({ theme }),
        })
        const list = wrapper.classes()
        wrapper.unmount()
        return {
          control: list.find(name => name.startsWith('[--mz-box-size')),
          text: list.find(name => name.startsWith('text-') && name.includes('/') && !name.includes('on-')),
        }
      }
      const normal = classes({})
      const large = classes({ controlSize: 'xl' })
      expect(large.text).toBe(normal.text)
      expect(large.control).not.toBe(normal.control)
      expect(classes({ size: 'lg', controlSize: 'md' }).control).toBe(normal.control)
    }
  })

  it('is larger for a switch, and one class can replace it', () => {
    for (const theme of ['material', 'normal'] as const) {
      const size = (component: any, props = {}) => {
        const wrapper = mount(component, {
          props,
          ...withMuz({ theme }),
        })
        const list = wrapper.classes().filter(name => name.startsWith('[--mz-choice-size'))
        wrapper.unmount()
        return list
      }
      expect(size(MCheckbox)).toEqual(['[--mz-choice-size:var(--mz-box-size)]'])
      expect(size(MSwitch)).toEqual(['[--mz-choice-size:var(--mz-track-size)]'])
      expect(size(MSwitch, { class: '[--mz-choice-size:3rem]' })).toEqual(['[--mz-choice-size:3rem]'])
    }
  })

  it('comes from the group', () => {
    const wrapper = mount(MRadioGroup, {
      props: { options, controlSize: 'xl' },
      ...withMuz(),
    })
    expect(wrapper.findAll('.\\[--mz-box-size\\:1\\.5rem\\]')).toHaveLength(3)
  })
})

describe('loading', () => {
  it('shows a spinner, keeps focus and its value, and blocks changes', async () => {
    for (const component of [MCheckbox, MRadio, MSwitch]) {
      const wrapper = mount({
        render: () => h('form', [
          h(component as any, {
            name: 'a',
            value: 'x',
            modelValue: component === MRadio
              ? 'x'
              : true,
            loading: true,
          }),
        ]),
      }, withMuz())
      const input = inputs()[0]!
      input.focus()
      expect(document.activeElement).toBe(input)
      expect(input.disabled).toBe(false)
      expect(input.getAttribute('aria-busy')).toBe('true')
      expect(input.getAttribute('aria-disabled')).toBe('true')
      expect(wrapper.html()).toContain('animate-spin')
      await click(0)
      expect(states()).toBe('x')
      expect(new FormData(wrapper.element as HTMLFormElement).get('a')).toBe('x')
      wrapper.unmount()
    }
  })

  it('shows a still icon without animations', () => {
    const wrapper = mount(MSwitch, {
      props: { loading: true, disableAnimation: true },
      ...withMuz(),
    })
    expect(wrapper.html()).not.toContain('animate-spin')
    expect(wrapper.text()).toContain('hourglass_top')
  })

  it('spins where the group was changed, and blocks the rest', async () => {
    const loading = ref(false)
    const model = ref<any[]>([])
    const wrapper = mount({
      render: () => h(MCheckboxGroup, {
        options,
        'selectAll': 'All',
        'loading': loading.value,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: any) => {
          model.value = value
          loading.value = true
        },
      }),
    }, withMuz())
    const spinning = () => inputs().map(input => input.getAttribute('aria-busy') === 'true'
      ? 's'
      : '.').join('')
    await click(2)
    expect(spinning()).toBe('..s.')
    expect(inputs().every(input => input.getAttribute('aria-disabled') === 'true')).toBe(true)
    await click(0)
    await click(1)
    expect(model.value).toEqual(['b'])
    expect(states()).toBe('-oxo')

    loading.value = false
    await settle()
    await click(0)
    expect(model.value).toEqual(['a', 'b', 'c'])
    expect(spinning()).toBe('s...')

    // Loading that no change has caused.
    loading.value = false
    await settle()
    loading.value = true
    await settle()
    expect(spinning()).toBe('ssss')
    expect(wrapper.find('[role="group"]').attributes('aria-busy')).toBe('true')
  })
})

describe('server render', () => {
  const page = (model: any) => ({
    render: () => h(MProvider, () => [
      h(MCheckbox, { label: 'One', indeterminate: true }),
      h(MCheckboxGroup, {
        options,
        'modelValue': model.list,
        'onUpdate:modelValue': (value: any) => { model.list = value },
      }),
      h(MRadioGroup, {
        options,
        'modelValue': model.one,
        'onUpdate:modelValue': (value: any) => { model.one = value },
      }),
    ]),
  })

  it('shows the state, hydrates, and keeps clicks made before that', async () => {
    const server = createSSRApp(page({
      list: ['b'],
      one: 'a',
    }))
    server.use(createMuz())
    const html = await renderToString(server)
    expect(html.match(/ checked/g)).toHaveLength(2)
    expect(html).toContain('data-state="indeterminate"')

    const root = document.createElement('div')
    document.body.append(root)
    root.innerHTML = html
    // a, c in the checkbox group and c in the radio group.
    for (const index of [1, 3, 6])
      inputs()[index]!.click()

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')
    const { reactive } = await import('vue')
    const model = reactive({
      list: ['b'],
      one: 'a',
    })
    const app = createSSRApp(page(model))
    app.use(createMuz({ syncRoot: false }))
    app.mount(root)
    await settle()
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    expect(model).toEqual({
      list: ['b', 'a', 'c'],
      one: 'c',
    })
    expect(states()).toBe('-xxxoox')
    app.unmount()
    root.remove()
  })
})
