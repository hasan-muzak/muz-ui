import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MOtpField } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function otp(props: object = {}) {
  const wrapper = mount(MOtpField, {
    ...withMuz(),
    attachTo: document.body,
    props: {
      ...props,
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    },
  })
  const el = wrapper.find('input').element
  return {
    wrapper,
    el,
    last: () => wrapper.emitted('update:modelValue')?.at(-1)?.[0],
    boxes: () => wrapper.findAll('[data-mz-cell]').map(cell => cell.text()),
    active: () => wrapper.findAll('[data-mz-cell]').findIndex(cell => cell.attributes('data-active') !== undefined),
    /** As the browser does it: replace what is selected, then tell. */
    type: async (text: string, inputType = 'insertText') => {
      await wrapper.find('input').trigger('beforeinput')
      const [start, end] = [el.selectionStart!, el.selectionEnd!]
      el.value = el.value.slice(0, start) + text + el.value.slice(end)
      el.setSelectionRange(start + text.length, start + text.length)
      el.dispatchEvent(new InputEvent('input', { inputType }))
      await settle()
    },
    focus: async () => {
      el.focus()
      await settle()
    },
    key: (key: string) => wrapper.find('input').trigger('keydown', { key }),
    paste: async (text: string) => {
      await wrapper.find('input').trigger('paste', {
        clipboardData: {
          getData: () => text,
        },
      })
      await settle()
    },
  }
}

describe('mOtpField', () => {
  it('is one field for the code from a message', () => {
    const { el, boxes } = otp({ label: 'Code', name: 'code' })
    expect(el.autocomplete).toBe('one-time-code')
    expect(el.inputMode).toBe('numeric')
    expect(boxes()).toHaveLength(6)
  })

  it('takes one character after the other, and tells when it is complete', async () => {
    const { wrapper, focus, type, boxes, active, last } = otp({ length: 3 })
    await focus()
    expect(active()).toBe(0)
    await type('1')
    await type('x')
    expect(active()).toBe(1)
    await type('2')
    expect(wrapper.emitted('complete')).toBeUndefined()
    await type('3')
    expect(boxes()).toEqual(['1', '2', '3'])
    expect(last()).toBe('123')
    expect(wrapper.emitted('complete')).toEqual([
      ['123'],
    ])
    // Full: the last box stays chosen, and typing replaces it.
    expect(active()).toBe(2)
    await type('4')
    expect(wrapper.emitted('complete')!.at(-1)).toEqual(['124'])
  })

  it('moves with the arrows and replaces', async () => {
    const { focus, key, type, boxes, active } = otp({ length: 4, modelValue: '123' })
    await focus()
    expect(active()).toBe(3)
    await key('ArrowLeft')
    await key('ArrowLeft')
    expect(active()).toBe(1)
    await type('9')
    expect(boxes()).toEqual(['1', '9', '3', ''])
    expect(active()).toBe(2)
    await key('Home')
    expect(active()).toBe(0)
    await key('End')
    expect(active()).toBe(3)
  })

  it('goes back when it deletes', async () => {
    const { focus, key, type, boxes, active } = otp({ length: 4, modelValue: '1234' })
    await focus()
    await key('ArrowLeft')
    expect(active()).toBe(2)
    await type('', 'deleteContentBackward')
    expect(boxes()).toEqual(['1', '2', '4', ''])
    expect(active()).toBe(1)
  })

  it('takes a whole code from the clipboard, whatever is in it', async () => {
    const { focus, paste, last, el } = otp({ modelValue: '12' })
    await focus()
    await paste('Your code: 123-456')
    expect(last()).toBe('123456')
    expect(el.value).toBe('123456')
    await paste('٩٨٧٦٥٤')
    expect(last()).toBe('987654')
  })

  it('knows other characters', async () => {
    const letters = otp({ characters: 'alphanumeric', uppercase: true, length: 4 })
    await letters.paste('a1-b2')
    expect(letters.last()).toBe('A1B2')
    const own = otp({ characters: /[abc]/g, length: 4 })
    await own.paste('aabbccdd')
    expect(own.last()).toBe('aabb')
  })

  it('can hide them', () => {
    const { el, boxes } = otp({ masked: true, modelValue: '12', length: 2 })
    expect(el.type).toBe('password')
    expect(boxes()).toEqual(['•', '•'])
  })

  it('cannot be changed while it is checked', async () => {
    const { el, paste, last } = otp({ loading: true })
    expect(el.readOnly).toBe(true)
    await paste('123456')
    expect(last()).toBeUndefined()
  })

  it('has groups', () => {
    expect(otp({ groupSize: 4 }).wrapper.findAll('[data-mz-cell]:first-child')).toHaveLength(2)
  })
})
