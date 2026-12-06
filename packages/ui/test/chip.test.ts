import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MChip, MChipGroup, MPopover } from '../src/runtime'
import { button, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function inputs() {
  return [
    ...document.querySelectorAll<HTMLInputElement>('input'),
  ]
}
async function click(index: number): Promise<void> {
  inputs()[index]!.click()
  await settle()
}
function states() {
  return inputs().map(input => input.checked
    ? 'x'
    : 'o').join('')
}
const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
  { value: 'c', label: 'C' },
]
function group(props: object, initial?: any) {
  const model = ref(initial)
  mount({
    render: () => h(MChipGroup, {
      'options': options,
      'modelValue': model.value,
      'onUpdate:modelValue': (value: any) => {
        model.value = value
      },
      ...props,
    }),
  }, withMuz())
  return model
}

describe('mChip', () => {
  it('is a button, or a link', async () => {
    const pressed = vi.fn()
    const chip = mount(MChip, {
      props: { label: 'Export', icon: 'download' },
      attrs: { onClick: pressed },
      ...withMuz(),
    })
    expect(chip.find('input').exists()).toBe(false)
    expect(chip.find('button').attributes('type')).toBe('button')
    chip.find('button').element.click()
    await chip.setProps({ disabled: true })
    chip.find('button').element.click()
    expect(pressed).toHaveBeenCalledOnce()
    expect(mount(MChip, {
      props: { label: 'Docs', href: '/docs' },
      ...withMuz(),
    }).find('a').attributes('href')).toBe('/docs')
  })

  it('is a checkbox with `v-model`, named by its text', async () => {
    const on = ref(false)
    const listener = vi.fn()
    const wrapper = mount({
      render: () => h(MChip, {
        'label': 'Unread',
        'name': 'unread',
        'modelValue': on.value,
        'onUpdate:modelValue': (value?: boolean) => {
          on.value = !!value
        },
        'onClick': listener,
      }),
    }, withMuz())
    const input = inputs()[0]!
    expect(input.type).toBe('checkbox')
    expect(input.labels![0]!.textContent!.replace('check', '').trim()).toBe('Unread')
    await click(0)
    expect(on.value).toBe(true)
    expect(wrapper.attributes('data-state')).toBe('checked')
    expect(listener).toHaveBeenCalledOnce()
  })

  it('shows a check mark only where something can be selected', () => {
    const marks = (props: object) => mount(MChip, {
      props,
      ...withMuz(),
    }).findAll('[data-mz-icon]').map(el => el.text())
    expect(marks({ label: 'x' })).toEqual([])
    expect(marks({ label: 'x', modelValue: true })).toEqual(['check'])
    expect(marks({ label: 'x', modelValue: true, icon: 'mail' })).toEqual(['mail', 'check'])
    expect(marks({ label: 'x', modelValue: true, checkedIcon: false })).toEqual([])
    expect(marks({ label: 'x', active: true })).toEqual([])
  })

  it('takes the colour it is given as a whole, and is grey without one', () => {
    for (const theme of ['material', 'normal'] as const) {
      const classes = (props: object) => mount(MChip, {
        props: { label: 'x', ...props },
        ...withMuz({ theme }),
      }).classes()
      expect(classes({ variant: 'tonal', color: 'success' })).toEqual(expect.arrayContaining(['tone-success', 'bg-tone-tint']))
      expect(classes({ variant: 'tonal', color: 'success' }).some(name => name.startsWith('bg-surface'))).toBe(false)
      expect(classes({ variant: 'tonal' })).not.toContain('bg-tone-tint')
      expect(classes({ color: 'success' })).toContain('border-tone/40')
      const text = classes({ variant: 'text', color: 'success' })
      expect(text.some(name => name.startsWith('bg-') || name.startsWith('shadow-'))).toBe(false)
      expect(text).toContain(theme === 'material'
        ? 'text-tone'
        : 'text-on-tone-container')
      // A filter that is off must not look selected.
      expect(classes({ color: 'success', modelValue: false })).not.toContain('border-tone/40')
    }
  })

  it('can be selected and removed separately', async () => {
    const wrapper = mount(MChip, {
      props: { label: 'x', modelValue: false, removable: true },
      ...withMuz(),
    })
    await wrapper.find('[data-mz-remove]').trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    inputs()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }))
    expect(wrapper.emitted('remove')).toHaveLength(2)
  })

  it('opens a popover', async () => {
    mount(MPopover, {
      props: { title: 'Status', disableAnimation: true },
      slots: {
        trigger: () => h(MChip, { label: 'Status', active: true, trailingIcon: 'arrow_drop_down' }),
      },
      ...withMuz(),
    })
    await settle()
    const trigger = document.querySelector<HTMLButtonElement>('button')!
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    trigger.click()
    // Reka loads the content on demand the first time.
    await vi.waitFor(() => expect(document.querySelector('[role=dialog]')).not.toBeNull())
    await settle()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
  })
})

describe('mChipGroup', () => {
  it('holds one value, which a second press takes back', async () => {
    const model = group({ label: 'Period' })
    expect(document.querySelector('[role=radiogroup]')).toBeTruthy()
    expect(inputs().every(input => input.type === 'radio' && input.name === inputs()[0]!.name)).toBe(true)
    await click(1)
    expect([
      model.value,
      states(),
    ]).toEqual(['b', 'oxo'])
    await click(2)
    expect([
      model.value,
      states(),
    ]).toEqual(['c', 'oox'])
    await click(2)
    expect([
      model.value,
      states(),
    ]).toEqual([undefined, 'ooo'])
    // A browser need not turn Space on a selected radio button into a click.
    await click(0)
    inputs()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }))
    await settle()
    expect(states()).toBe('ooo')
  })

  it('keeps one selected when required', async () => {
    const model = group({ required: true }, 'a')
    await click(0)
    expect([
      model.value,
      states(),
    ]).toEqual(['a', 'xoo'])
  })

  it('holds several with `multiple`, up to `max`', async () => {
    const model = group({ multiple: true, max: 2 })
    expect(document.querySelector('[role=group]')).toBeTruthy()
    await click(0)
    await click(2)
    expect([
      model.value,
      states(),
    ]).toEqual([
      ['a', 'c'],
      'xox',
    ])
    expect(inputs().map(input => input.disabled)).toEqual([false, true, false])
    await click(0)
    expect([
      model.value,
      states(),
    ]).toEqual([
      ['c'],
      'oox',
    ])
  })

  it('hands `xs` down and keeps its own text readable', () => {
    const wrapper = mount(MChipGroup, {
      props: { options, size: 'xs', label: 'Period' },
      ...withMuz(),
    })
    expect(wrapper.find('[data-variant]').classes()).toContain('h-5')
    expect(wrapper.classes()).toContain('text-xs/5')
  })

  it('leaves chips without a value alone', async () => {
    const pressed = vi.fn()
    mount({
      render: () => h(MChipGroup, { multiple: true, size: 'lg' }, () => [
        h(MChip, { value: 'a', label: 'A' }),
        h(MChip, { label: 'More', onClick: pressed }),
      ]),
    }, withMuz())
    expect(inputs()).toHaveLength(1)
    button('More').click()
    expect(pressed).toHaveBeenCalledOnce()
    expect(button('More').parentElement!.classList).toContain('h-9')
  })

  it('blocks changes while loading, and spins on the one that was changed', async () => {
    const loading = ref(false)
    const model = ref<any>([])
    mount({
      render: () => h(MChipGroup, {
        options,
        'multiple': true,
        'loading': loading.value,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: any) => {
          model.value = value
          loading.value = true
        },
      }),
    }, withMuz())
    await click(1)
    expect(document.querySelectorAll('[data-mz-spinner]')).toHaveLength(1)
    await click(2)
    expect([
      model.value,
      states(),
    ]).toEqual([
      ['b'],
      'oxo',
    ])
    expect(inputs().some(input => input.disabled)).toBe(false)
  })

  it('takes part in a form, including reset', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(MChipGroup, { options, name: 'size' }),
      ]),
    }, withMuz())
    const form = wrapper.element as HTMLFormElement
    await click(1)
    expect(new FormData(form).getAll('size')).toEqual(['b'])
    form.reset()
    await settle()
    expect(states()).toBe('ooo')
  })

  it('keeps a press made before hydration', async () => {
    const model = ref<any>()
    const component = {
      render: () => h(MChipGroup, {
        options,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: any) => {
          model.value = value
        },
      }),
    }
    const server = createSSRApp(component)
    server.use(createMuz({ syncRoot: false }))
    const root = document.createElement('div')
    root.innerHTML = await renderToString(server)
    document.body.append(root)
    inputs()[1]!.checked = true
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const app = createSSRApp(component)
    app.use(createMuz({ syncRoot: false }))
    app.mount(root)
    await settle()
    expect(warn).not.toHaveBeenCalled()
    expect([
      model.value,
      states(),
    ]).toEqual(['b', 'oxo'])
    app.unmount()
    root.remove()
    warn.mockRestore()
  })
})
