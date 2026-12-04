import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, ref } from 'vue'
import { MTextarea, MTextField } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

/** A parent with `v-model`, as an app has. `accept` is what it makes of the text. */
function bound(props: object = {}, options: { initial?: any, component?: any, accept?: (value: any) => any, slots?: any, theme?: 'material' | 'normal' } = {}) {
  const model = ref(options.initial ?? '')
  const wrapper = mount({
    render: () => h(options.component ?? MTextField, {
      ...props,
      'modelValue': model.value,
      'onUpdate:modelValue': (value: any) => {
        model.value = options.accept
          ? options.accept(value)
          : value
      },
    }, options.slots),
  }, withMuz({ theme: options.theme ?? 'material' }))
  const input = wrapper.find<HTMLInputElement>('input, textarea')
  return { model, wrapper, input }
}
async function type(input: any, text: string) {
  input.element.focus()
  input.element.value = text
  await input.trigger('input')
  await settle()
}

for (const [name, component] of [
  ['MTextField', MTextField],
  ['MTextarea', MTextarea],
] as const) {
  describe(name, () => {
    it('follows the model and changes it', async () => {
      const { model, input } = bound({}, { component, initial: 'a' })
      expect(input.element.value).toBe('a')
      await type(input, 'ab')
      expect(model.value).toBe('ab')
      model.value = 'c'
      await settle()
      expect(input.element.value).toBe('c')
      model.value = null
      await settle()
      expect(input.element.value).toBe('')
    })

    it('goes back when the parent does not take the text', async () => {
      const { input } = bound({}, {
        component,
        initial: '12',
        accept: (value: string) => value.replace(/\D/g, ''),
      })
      await type(input, '12a')
      expect(input.element.value).toBe('12')
    })

    it('waits for an input method', async () => {
      const { model, input } = bound({}, { component })
      await input.trigger('compositionstart')
      await type(input, 'に')
      expect(model.value).toBe('')
      await input.trigger('compositionend')
      expect(model.value).toBe('に')
    })

    it('trims', async () => {
      const { model, input } = bound({
        modelModifiers: { trim: true },
      }, { component })
      await type(input, 'a ')
      expect(model.value).toBe('a')
      // The next word may follow.
      expect(input.element.value).toBe('a ')
      await input.trigger('change')
      expect(input.element.value).toBe('a')
    })

    it('waits for the change when lazy', async () => {
      const { model, input } = bound({
        modelModifiers: { lazy: true },
      }, { component })
      await type(input, 'a')
      expect(model.value).toBe('')
      await input.trigger('change')
      expect(model.value).toBe('a')
    })

    it('connects label, description and error', async () => {
      const { wrapper, input } = bound({
        'id': 'x',
        'label': 'Name',
        'description': 'Help',
        'aria-describedby': 'y',
      }, { component })
      expect(wrapper.find('label').attributes('for')).toBe('x')
      expect(input.attributes('aria-describedby')).toBe('y x-description')
      expect(wrapper.find('#x-description').text()).toBe('Help')

      const invalid = bound({
        id: 'x',
        label: 'Name',
        description: 'Help',
        error: 'Wrong',
      }, { component })
      expect(invalid.input.attributes()).toMatchObject({ 'aria-invalid': 'true', 'aria-describedby': 'x-error' })
      expect(invalid.wrapper.find('#x-error').text()).toContain('Wrong')
      expect(invalid.wrapper.find('#x-description').exists()).toBe(false)
      expect(invalid.wrapper.classes()).toContain('tone-error')
    })

    it('puts attributes on the input, class and style on the root', () => {
      const { wrapper, input } = bound({
        'class': 'mt-4',
        'style': 'width: 10px',
        'data-x': 1,
        'autocomplete': 'off',
        'maxlength': 5,
      }, { component })
      expect(wrapper.classes()).toContain('mt-4')
      expect(wrapper.attributes('style')).toContain('width')
      expect(input.attributes()).toMatchObject({ 'data-x': '1', 'autocomplete': 'off', 'maxlength': '5' })
      expect(input.attributes('style')).toBeUndefined()
      expect(wrapper.attributes('data-x')).toBeUndefined()
    })

    it('has a floating label in Material, one above in Normal', () => {
      expect(bound({ label: 'Name' }, { component }).wrapper.find('legend').exists()).toBe(true)
      expect(bound({ label: 'Name', variant: 'filled' }, { component }).wrapper.find('legend').exists()).toBe(false)
      const normal = bound({ label: 'Name' }, { component, theme: 'normal' })
      expect(normal.wrapper.find('legend').exists()).toBe(false)
      expect(normal.wrapper.find('label').element.contains(normal.input.element)).toBe(false)
      expect(bound({ label: 'Name', labelPlacement: 'floating' }, { component, theme: 'normal' }).wrapper.find('legend').exists()).toBe(true)
    })

    it('is round at the top only when filled in Material', () => {
      const box = (props: object) => bound(props, { component }).wrapper.find('[class*="group/box"]').classes().filter(name => name.startsWith('rounded'))
      expect(box({ variant: 'filled' })).toEqual(['rounded-t-xs'])
      expect(box({ variant: 'filled', radius: 'lg' })).toEqual(['rounded-t-lg'])
      expect(box({ variant: 'outlined', radius: 'lg' })).toEqual(['rounded-lg'])
      expect(box({ variant: 'underlined', radius: 'lg' })).toEqual([])
    })

    it('replaces the background of every variant with a surface', () => {
      for (const theme of ['material', 'normal'] as const) {
        for (const variant of [
          'outlined',
          'filled',
          'underlined',
          'text',
        ]) {
          const classes = bound({ variant, surface: true }, { component, theme }).wrapper.find('[class*="group/box"]').classes()
          expect(classes.filter(name => /(?:^|:hover:)bg-/.test(name)).sort()).toEqual(['bg-on-surface/5', 'group-not-data-disabled/field:hover:bg-on-surface/7'])
        }
      }
    })

    it('clears', async () => {
      const onClear = vi.fn()
      const { model, wrapper, input } = bound({ clearable: true, onClear }, { component, initial: 'a' })
      await wrapper.find('button').trigger('click')
      await settle()
      expect(model.value).toBe('')
      expect(input.element.value).toBe('')
      expect(onClear).toHaveBeenCalledOnce()
      expect(wrapper.find('button').exists()).toBe(false)
      expect(bound({ clearable: true, readonly: true }, { component, initial: 'a' }).wrapper.find('button').exists()).toBe(false)
    })

    it('counts', () => {
      expect(bound({ counter: true }, { component, initial: 'abc' }).wrapper.text()).toContain('3')
      expect(bound({ counter: true, maxlength: 9 }, { component, initial: 'abc' }).wrapper.text()).toContain('3/9')
    })

    it('shows the message of the browser until the text is right', async () => {
      const { wrapper, input } = bound({ id: 'x', required: true }, { component })
      let message = 'Fill this in'
      Object.defineProperty(input.element, 'validationMessage', {
        get: () => message,
      })
      Object.defineProperty(input.element, 'validity', {
        get: () => ({ valid: !message }),
      })
      const event = new Event('invalid', { cancelable: true })
      input.element.dispatchEvent(event)
      await nextTick()
      expect(event.defaultPrevented).toBe(true)
      expect(wrapper.find('#x-error').text()).toContain('Fill this in')
      expect(document.activeElement).toBe(input.element)
      message = ''
      await type(input, 'a')
      expect(wrapper.find('#x-error').exists()).toBe(false)
    })

    it('follows a form reset', async () => {
      const model = ref('first')
      const wrapper = mount({
        render: () => h('form', [
          h(component as any, {
            'modelValue': model.value,
            'onUpdate:modelValue': (value: string) => {
              model.value = value
            },
          }),
        ]),
      }, withMuz())
      await type(wrapper.find('input, textarea'), 'second')
      expect(model.value).toBe('second');
      (wrapper.element as HTMLFormElement).reset()
      await new Promise(resolve => setTimeout(resolve))
      await settle()
      expect(model.value).toBe('first')
      expect(wrapper.find<HTMLInputElement>('input, textarea').element.value).toBe('first')
    })
  })
}

describe('a password', () => {
  it('can be shown, and hides when it is submitted', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(MTextField, { type: 'password', modelValue: 'secret' }),
      ]),
    }, withMuz())
    const input = wrapper.find('input')
    const button = wrapper.find('button')
    expect(input.attributes()).toMatchObject({ type: 'password', spellcheck: 'false' })
    expect(button.attributes()).toMatchObject({ 'type': 'button', 'aria-label': 'Show password', 'aria-pressed': 'false' })
    await button.trigger('click')
    expect(input.attributes('type')).toBe('text')
    expect(button.attributes('aria-pressed')).toBe('true')
    await wrapper.trigger('submit')
    expect(input.attributes('type')).toBe('password')
  })
})

describe('a search', () => {
  it('has an icon and a clear button, unless told otherwise', () => {
    const search = bound({ type: 'search' }, { initial: 'a' })
    expect(search.wrapper.text()).toContain('search')
    expect(search.wrapper.find('button').exists()).toBe(true)
    const plain = bound({ type: 'search', icon: false, clearable: false }, { initial: 'a' })
    expect(plain.wrapper.text()).not.toContain('search')
    expect(plain.wrapper.find('button').exists()).toBe(false)
  })
})

describe('a textarea', () => {
  it('keeps its height with a copy of the text', () => {
    const auto = bound({ rows: 2, maxRows: 4 }, { component: MTextarea, initial: 'a\nb' })
    const copy = auto.wrapper.find('[style*="--mz-min-height"]')
    expect(copy.attributes('style')).toMatch(/2lh[\s\S]*4lh/)
    expect(copy.attributes('aria-hidden')).toBe('true')
    expect(copy.text()).toBe('a\nb')
    const fixed = bound({ rows: 2, resize: 'none' }, { component: MTextarea })
    expect(fixed.wrapper.find('[style*="--mz-min-height"]').exists()).toBe(false)
    expect(fixed.input.attributes('rows')).toBe('2')
  })
})

describe('a mask', () => {
  const mask = '#### ####'

  it('shows and gives the text with the pattern', async () => {
    const { model, input } = bound({ mask }, { initial: '12345' })
    expect(input.element.value).toBe('1234 5')
    expect(input.attributes('inputmode')).toBe('numeric')
    await type(input, '1234 56x')
    expect(input.element.value).toBe('1234 56')
    expect(model.value).toBe('1234 56')
  })

  it('can give only what was filled in', async () => {
    const { model, input } = bound({ mask, unmasked: true }, { initial: '12345' })
    expect(input.element.value).toBe('1234 5')
    await type(input, '1234 56')
    expect(model.value).toBe('123456')
    expect(input.element.value).toBe('1234 56')
    model.value = '99999'
    await settle()
    expect(input.element.value).toBe('9999 9')
  })

  it('clears, and waits when lazy', async () => {
    const { model, wrapper, input } = bound({
      mask,
      unmasked: true,
      clearable: true,
      modelModifiers: { lazy: true },
    })
    await type(input, '12345')
    expect(input.element.value).toBe('1234 5')
    expect(model.value).toBe('')
    await input.trigger('change')
    expect(model.value).toBe('12345')
    await settle()
    await wrapper.find('button').trigger('click')
    expect(model.value).toBe('')
    await type(input, '9')
    expect(input.element.value).toBe('9')
  })
})
