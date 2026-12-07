import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MSegmentedButton } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const options = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

function segments(): HTMLButtonElement[] {
  return [
    ...document.querySelectorAll<HTMLButtonElement>('button'),
  ]
}
function states(): string {
  return segments().map(segment => segment.hasAttribute('data-selected')
    ? 'x'
    : 'o').join('')
}
async function click(index: number): Promise<void> {
  segments()[index]!.click()
  await settle()
}

function control(props: object, initial?: unknown, muz = {}) {
  const model = ref<any>(initial)
  const wrapper = mount(() => h(MSegmentedButton, {
    options,
    ...props,
    'modelValue': model.value,
    'onUpdate:modelValue': (value: unknown) => {
      model.value = value
    },
  }), withMuz(muz))
  return { model, wrapper }
}

describe('mSegmentedButton', () => {
  it('selects one, as radio buttons in a radio group', async () => {
    const { model, wrapper } = control({}, 'day')
    expect(wrapper.find('[role=radiogroup]').exists()).toBe(true)
    expect(segments().map(segment => segment.getAttribute('role'))).toEqual(['radio', 'radio', 'radio'])
    expect(states()).toBe('xoo')
    await click(2)
    expect(model.value).toBe('month')
    expect(states()).toBe('oox')
    expect(segments()[2]!.getAttribute('aria-checked')).toBe('true')
    expect(segments()[0]!.getAttribute('aria-checked')).toBe('false')
    // Pressing the selected one clears it, unless it is required.
    await click(2)
    expect(model.value).toBeUndefined()
  })

  it('keeps the last selection when required', async () => {
    const single = control({ required: true }, 'week')
    await click(1)
    expect(single.model.value).toBe('week')
    single.wrapper.unmount()

    const many = control({ multiple: true, required: true }, ['week'])
    await click(1)
    expect(many.model.value).toEqual(['week'])
  })

  it('selects several with multiple, as toggle buttons', async () => {
    const { model, wrapper } = control({ multiple: true }, [])
    expect(wrapper.find('[role=group]').exists()).toBe(true)
    await click(0)
    await click(2)
    expect(model.value).toEqual(['day', 'month'])
    expect(segments().map(segment => segment.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'true'])
    await click(0)
    expect(model.value).toEqual(['month'])
  })

  it('moves focus with the arrow keys, past disabled segments, and enters on the selected one', async () => {
    control({
      options: [
        options[0],
        { ...options[1], disabled: true },
        options[2],
      ],
    }, 'month')
    await settle()
    // One tab stop, the group, which passes focus on to the selected segment.
    expect(segments().map(segment => segment.tabIndex)).toEqual([-1, -1, -1])
    document.querySelector<HTMLElement>('[role=radiogroup]')!.focus()
    await settle()
    expect(document.activeElement).toBe(segments()[2])
    segments()[2]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement).toBe(segments()[0])
    segments()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement).toBe(segments()[2])
  })

  it('does nothing when disabled, as a whole or one segment', async () => {
    const all = control({ disabled: true }, 'day')
    expect(segments().every(segment => segment.disabled)).toBe(true)
    await click(1)
    expect(all.model.value).toBe('day')
    all.wrapper.unmount()

    const one = control({
      options: [
        options[0],
        { ...options[1], disabled: true },
      ],
    }, 'day')
    expect(segments()[1]!.disabled).toBe(true)
    expect(segments()[1]!.hasAttribute('data-disabled')).toBe(true)
    await click(1)
    expect(one.model.value).toBe('day')
  })

  it('puts the check in place of the icon, but keeps the icon of a segment without text', () => {
    control({
      options: [
        { value: 'a', label: 'A', icon: 'home' },
        { value: 'b', icon: 'star', ariaLabel: 'Starred' },
        { value: 'c', label: 'C' },
      ],
      multiple: true,
    }, ['a', 'b', 'c'])
    const icons = segments().map(segment => segment.querySelector('[data-mz-icon]')?.textContent?.trim())
    expect(icons).toEqual(['check', 'star', 'check'])
    expect(segments()[1]!.getAttribute('aria-label')).toBe('Starred')
  })

  it('has no check with checkedIcon false', () => {
    control({ checkedIcon: false }, 'day')
    expect(document.querySelector('[data-mz-icon]')).toBeNull()
  })

  it('takes its colour, size and the width of its container, in both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      for (const [size, height] of [
        ['xs', 'h-7'],
        ['sm', 'h-9'],
        ['md', 'h-10.5'],
        ['lg', 'h-12'],
        ['xl', 'h-14'],
      ]) {
        const { wrapper } = control({ size, color: 'tertiary', block: true }, 'day', { theme })
        const root = wrapper.find('[role=radiogroup]')
        expect(root.classes()).toEqual(expect.arrayContaining([height, 'tone-tertiary', 'w-full']))
        expect(wrapper.find('button').classes()).toContain('flex-1')
        wrapper.unmount()
      }
    }
  })

  it('takes defaults from the provider', () => {
    const { wrapper } = control({}, 'day', {
      defaults: {
        MSegmentedButton: { size: 'xl', checkedIcon: 'done_all' },
      },
    })
    expect(wrapper.find('[role=radiogroup]').classes()).toContain('h-14')
    expect(wrapper.find('[data-mz-icon]').text()).toBe('done_all')
  })

  it('lets ui reach every part, an option\'s own after the component\'s', () => {
    const { wrapper } = control({
      options: [
        { value: 'a', label: 'A', icon: 'home' },
        {
          value: 'b',
          label: 'B',
          icon: 'star',
          ui: { label: 'x-own' },
        },
      ],
      ui: {
        root: 'x-root',
        segment: 'x-segment',
        check: 'x-check',
        icon: 'x-icon',
        label: 'x-label',
        ripple: 'x-ripple',
        rippleWave: 'x-wave',
      },
    }, 'a')
    const el = wrapper.element.ownerDocument
    expect(el.querySelectorAll('.x-root')).toHaveLength(1)
    expect(el.querySelectorAll('.x-segment')).toHaveLength(2)
    expect(el.querySelector('.x-check')!.textContent!.trim()).toBe('check')
    expect(el.querySelector('.x-icon')!.textContent!.trim()).toBe('star')
    expect(el.querySelectorAll('.x-label')).toHaveLength(2)
    expect(el.querySelector('.x-own')!.classList.contains('x-label')).toBe(true)
    expect(el.querySelectorAll('.x-ripple')).toHaveLength(2)
    expect(el.querySelectorAll('.x-wave')).toHaveLength(2)
  })

  it('submits its value with a name', () => {
    control({ multiple: true, name: 'range' }, ['day', 'week'])
    expect([
      ...document.querySelectorAll<HTMLInputElement>('input[name=range]'),
    ].map(input => input.value)).toEqual(['day', 'week'])
  })

  it('renders on the server and hydrates without warnings', async () => {
    const component = {
      render: () => h(MSegmentedButton, { options, modelValue: 'week', disableAnimation: true }),
    }
    const server = createSSRApp(component)
    server.use(createMuz({ syncRoot: false }))
    const html = await renderToString(server)
    expect(html).toContain('data-mz-motion="none"')
    expect(html).toContain('data-selected')
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.append(root)
    const app = createSSRApp(component)
    app.use(createMuz({ syncRoot: false }))
    const warnings: unknown[] = []
    app.config.warnHandler = message => warnings.push(message)
    app.mount(root)
    await settle()
    expect(warnings).toEqual([])
    expect(states()).toBe('oxo')
    app.unmount()
    root.remove()
  })
})

describe('mSegmentedButton tonal', () => {
  it('drops the lines and fills the selected segment, in both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      const { wrapper } = control({ variant: 'tonal' }, 'day', { theme })
      const root = wrapper.find('[role=radiogroup]')
      expect(root.classes()).toContain('bg-tone-container')
      expect(root.classes()).not.toContain('border')
      const a = wrapper.find('[aria-checked=true]')
      const b = wrapper.find('[aria-checked=false]')
      expect(a.classes()).toContain('data-selected:bg-tone')
      expect(a.classes()).not.toContain('data-selected:bg-tone-container')
      expect(b.classes()).not.toContain('border-s')
      wrapper.unmount()
    }
  })
})
