import type { UploadContext } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MFileField } from '../src/runtime'
import { splitName } from '../src/runtime/utils/file'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function file(name: string, size = 10, type = '') {
  const result = new File(['x'], name, { type, lastModified: 1 })
  Object.defineProperty(result, 'size', { value: size })
  return result
}
const contract = { name: 'Contract.pdf', size: 2048 }
const budget = { name: 'Budget.xlsx', size: 1024 }

function field(props: object = {}, slots: object = {}) {
  const wrapper = mount(MFileField, {
    ...withMuz(),
    props: {
      'label': 'Files',
      ...props,
      'onUpdate:modelValue': (value: any) => wrapper.setProps({ modelValue: value }),
    } as any,
    slots,
  })
  return {
    wrapper,
    input: wrapper.find<HTMLInputElement>('[type=file]'),
    value: () => wrapper.props('modelValue') as any,
    add: async (...files: File[]) => {
      ;(wrapper.vm as any).add(files)
      await settle()
    },
  }
}

describe('splitName', () => {
  it('keeps the end of a name together', () => {
    expect(splitName('Quarterly report 2026.pdf')).toEqual(['Quarterly report 20', '26.pdf'])
    expect(splitName('a.pdf')).toEqual(['a.pdf', ''])
    expect(splitName('Contract.pdf')).toEqual(['Contract.pdf', ''])
    expect(splitName('A name without extension')).toEqual(['A name without extens', 'ion'])
  })
})

describe('mFileField', () => {
  it('takes one file, and the next one in its place', async () => {
    const { add, value, wrapper } = field()
    await add(file('a.txt'))
    expect(value().name).toBe('a.txt')
    await add(file('b.txt', 2048))
    expect(value().name).toBe('b.txt')
    expect(wrapper.text()).toContain('2 kB')
  })

  it('is named by its label and described by its files', () => {
    const { wrapper, input } = field({ modelValue: contract })
    expect(wrapper.find('label').attributes('for')).toBe(input.attributes('id'))
    const described = input.attributes('aria-describedby')!.split(' ')
    expect(described.map(id => wrapper.find(`[id="${id}"]`).text()).join(' ')).toContain('Contract.pdf')
  })

  it('shows tags that can be removed', async () => {
    const { wrapper, value } = field({
      multiple: true,
      modelValue: [contract, budget],
    })
    await wrapper.findAll('button').find(button => button.attributes('aria-label')?.startsWith('Remove') || button.attributes('aria-labelledby'))!.trigger('click')
    expect(value()).toEqual([budget])
  })

  it('shows the rest as a number', () => {
    const { wrapper } = field({
      multiple: true,
      maxTags: 1,
      modelValue: [contract, budget],
    })
    expect(wrapper.text()).toContain('+1')
    expect(wrapper.findAll('[data-mz-removable]')).toHaveLength(1)
  })

  it('counts', () => {
    const { wrapper } = field({
      multiple: true,
      counter: true,
      maxFiles: 5,
      modelValue: [contract, budget],
    })
    expect(wrapper.text()).toContain('2/5 · 3 kB')
  })

  it('takes the last one out with Delete, not when read only', async () => {
    const { input, value } = field({
      multiple: true,
      modelValue: [contract, budget],
    })
    await input.trigger('keydown', { key: 'Delete' })
    expect(value()).toEqual([contract])
    const fixed = field({ readonly: true, modelValue: contract })
    await fixed.input.trigger('keydown', { key: 'Delete' })
    expect(fixed.value()).toEqual(contract)
  })

  it('refuses what does not fit, and forgets that when it is cleared', async () => {
    const { wrapper, add, value } = field({ accept: '.pdf', maxSize: 1024 })
    await add(file('a.pdf'))
    await add(file('b.zip'))
    expect(wrapper.text()).toContain('This type of file is not possible: b.zip')
    expect(value().name).toBe('a.pdf')
    expect(wrapper.emitted('reject')).toHaveLength(1)
    await wrapper.find('[aria-label=Clear]').trigger('click')
    expect(value()).toBeNull()
    expect(wrapper.text()).not.toContain('b.zip')
  })

  it('sends files, and those that failed again', async () => {
    let fails = true
    const upload = vi.fn(async (sent: File, _: UploadContext) => {
      if (fails)
        throw new Error('No connection')
      return { name: sent.name, url: '/a' }
    })
    const { wrapper, add, value } = field({
      upload,
      name: 'cv',
      failedMessage: (error: Error) => error.message,
    })
    expect(wrapper.find('[type=file]').attributes('name')).toBeUndefined()
    await add(file('a.pdf'))
    expect(wrapper.text()).toContain('No connection')
    fails = false
    await wrapper.find('[aria-label="Try again"]').trigger('click')
    await settle()
    expect(value()).toEqual({ name: 'a.pdf', url: '/a' })
    expect(wrapper.text()).not.toContain('No connection')
  })

  it('opens the window from anywhere in the box, once', async () => {
    const { wrapper, input } = field({ browseLabel: 'Browse' })
    const click = vi.spyOn(input.element, 'click').mockImplementation(() => {})
    await wrapper.findAll('button').find(button => button.text() === 'Browse')!.trigger('click')
    expect(click).toHaveBeenCalledTimes(1)
  })
})
