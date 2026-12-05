import { useRegle } from '@regle/core'
import { email, required, withMessage } from '@regle/rules'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { MButton, MCheckbox, MCheckboxGroup, MForm, MFormField, MTextField } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const wait = (ms = 10) => new Promise(resolve => setTimeout(resolve, ms))

/** A form of a name and an email, with Regle. */
function signup(onSubmit = vi.fn(), extra: Record<string, unknown> = {}) {
  let regle: any
  const Demo = defineComponent({
    setup() {
      const form = ref({ name: '', email: '' })
      const { r$ } = useRegle(form, {
        name: { required },
        email: { required, email },
      }, { autoDirty: false })
      regle = r$
      return () => h(MForm, { regle: r$, onSubmit, ...extra }, () => [
        h(MFormField, { field: r$.name }, () => h(MTextField, {
          'label': 'Name',
          'modelValue': form.value.name,
          'onUpdate:modelValue': (value?: string | null) => (form.value.name = value ?? ''),
        })),
        h(MFormField, { field: r$.email }, () => h(MTextField, {
          'label': 'Email',
          'modelValue': form.value.email,
          'onUpdate:modelValue': (value?: string | null) => (form.value.email = value ?? ''),
        })),
        h(MButton, { type: 'submit' }, () => 'Send'),
      ])
    },
  })
  const wrapper = mount(Demo, withMuz())
  return {
    wrapper,
    regle: () => regle,
    inputs: () => wrapper.findAll('input:not([type=hidden])'),
  }
}

describe('mFormField', () => {
  it('hands a Regle field\'s required, message and state to the control inside', async () => {
    const { wrapper, regle, inputs } = signup()
    const name = inputs()[0]!
    expect(name.attributes('required')).toBeDefined()
    expect(name.attributes('aria-invalid')).toBeUndefined()
    expect(wrapper.text()).not.toContain('This field is required')

    regle().name.$touch()
    await settle()
    expect(name.attributes('aria-invalid')).toBe('true')
    expect(wrapper.text()).toContain('This field is required')
  })

  it('touches the field when it is left, not before', async () => {
    const { wrapper, regle, inputs } = signup()
    const [name, mail] = inputs()
    ;(name!.element as HTMLInputElement).focus()
    expect(regle().name.$dirty).toBe(false)
    name!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: mail!.element }))
    ;(mail!.element as HTMLInputElement).focus()
    await wait()
    await settle()
    expect(regle().name.$dirty).toBe(true)
    expect(wrapper.text()).toContain('This field is required')
  })

  it('takes a message of its own over the field\'s, and plain props without Regle', async () => {
    const wrapper = mount(() => h(MFormField, { error: 'Taken already', required: true, disabled: true }, () => h(MTextField, { label: 'Handle' })), withMuz())
    const input = wrapper.get('input')
    expect(wrapper.text()).toContain('Taken already')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('required')).toBeDefined()
    expect(input.attributes('disabled')).toBeDefined()
  })

  it('lets a prop on the control win', () => {
    const wrapper = mount(() => h(MFormField, { error: 'From the field' }, () => h(MTextField, { label: 'Handle', error: 'From the control' })), withMuz())
    expect(wrapper.text()).toContain('From the control')
    expect(wrapper.text()).not.toContain('From the field')
  })

  it('gives a group its message once, not each of its choices', () => {
    const wrapper = mount(() => h(MFormField, { error: 'Pick one' }, () => h(MCheckboxGroup, { label: 'Topics' }, () => [
      h(MCheckbox, { label: 'News', value: 'news' }),
      h(MCheckbox, { label: 'Tips', value: 'tips' }),
    ])), withMuz())
    expect(wrapper.text().match(/Pick one/g)).toHaveLength(1)
  })
  it('reads a list, whose messages and rules Regle keeps on the list itself', async () => {
    const Demo = defineComponent({
      setup() {
        const form = ref({ topics: [] as string[] })
        const { r$ } = useRegle(form, {
          topics: {
            required: withMessage(required, 'Choose one or more.'),
          },
        })
        void r$.$validate()
        return () => h(MFormField, { field: r$.topics }, () => h(MCheckboxGroup, { label: 'Topics' }, () => [
          h(MCheckbox, { label: 'News', value: 'news' }),
        ]))
      },
    })
    const wrapper = mount(Demo, withMuz())
    await settle()
    expect(wrapper.text()).toContain('Choose one or more.')
    expect(wrapper.text()).toContain('Topics *')
  })
})

describe('mForm', () => {
  it('validates first: invalid values are not sent, and the first invalid field has focus', async () => {
    const onSubmit = vi.fn()
    const onInvalid = vi.fn()
    const { wrapper, inputs } = signup(onSubmit, { onInvalid })
    expect(wrapper.get('form').attributes('novalidate')).toBeDefined()
    await wrapper.get('form').trigger('submit')
    await settle()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(onInvalid).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(inputs()[0]!.element)
    expect(wrapper.text()).toContain('This field is required')
  })

  it('sends valid values, and its submit button turns into a spinner until the handler is done', async () => {
    let finish!: () => void
    const onSubmit = vi.fn((_data: unknown) => new Promise<void>(resolve => (finish = resolve)))
    const { wrapper, inputs } = signup(onSubmit)
    await inputs()[0]!.setValue('Ada Lovelace')
    await inputs()[1]!.setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await settle()
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit.mock.calls[0]![0]).toEqual({ name: 'Ada Lovelace', email: 'ada@example.com' })
    const send = wrapper.get('button[type=submit]')
    expect(send.attributes('aria-busy')).toBe('true')
    expect(wrapper.get('form').attributes('aria-busy')).toBe('true')

    // Pressed again while it is running, nothing happens.
    await wrapper.get('form').trigger('submit')
    await settle()
    expect(onSubmit).toHaveBeenCalledOnce()

    finish()
    await settle()
    expect(send.attributes('aria-busy')).toBeUndefined()
  })

  it('without Regle, lets the browser validate and sends its FormData', async () => {
    const onSubmit = vi.fn()
    const wrapper = mount(() => h(MForm, { onSubmit }, () => h(MTextField, { label: 'Name', name: 'name', modelValue: 'Ada' })), withMuz())
    expect(wrapper.get('form').attributes('novalidate')).toBeUndefined()
    await wrapper.get('form').trigger('submit')
    await settle()
    expect(onSubmit.mock.calls[0]![0]).toBeInstanceOf(FormData)
    expect((onSubmit.mock.calls[0]![0] as FormData).get('name')).toBe('Ada')
  })

  it('turns off every field and button in it', () => {
    const wrapper = mount(() => h(MForm, { disabled: true }, () => [
      h(MTextField, { label: 'Name' }),
      h(MButton, { type: 'submit' }, () => 'Send'),
    ]), withMuz())
    expect(wrapper.get('input').attributes('disabled')).toBeDefined()
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
  })

  it('forgets what was touched when it is reset', async () => {
    const { wrapper, regle } = signup()
    regle().name.$touch()
    await settle()
    expect(regle().name.$dirty).toBe(true)
    await wrapper.get('form').trigger('reset')
    await wait()
    await settle()
    expect(regle().name.$dirty).toBe(false)
    expect(wrapper.text()).not.toContain('This field is required')
  })
})
