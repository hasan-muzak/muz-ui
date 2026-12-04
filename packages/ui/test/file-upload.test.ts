import type { UploadContext } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { MFileIcon, MFileUpload } from '../src/runtime'
import { formatBytes, isAccepted } from '../src/runtime/utils/file'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function file(name: string, size = 10, type = '') {
  const result = new File(['x'], name, { type, lastModified: 1 })
  Object.defineProperty(result, 'size', { value: size })
  return result
}

let given: string[]
beforeEach(() => {
  given = []
  let count = 0
  URL.createObjectURL = vi.fn(() => {
    given.push(`blob:${count}`)
    return `blob:${count++}`
  })
  URL.revokeObjectURL = vi.fn((url: string) => {
    given = given.filter(other => other !== url)
  })
})

function upload(props: object = {}, slots: object = {}) {
  const wrapper = mount(MFileUpload, {
    ...withMuz(),
    props: props as any,
    slots,
  })
  const last = () => (wrapper.emitted('update:modelValue')?.at(-1) as any[] | undefined)?.[0]
  return {
    wrapper,
    last,
    names: () => wrapper.findAll('li .truncate > bdi').map(name => name.text()),
    text: () => wrapper.text(),
    drop: async (...files: File[]) => {
      await settle()
      const dataTransfer = {
        files,
        items: files.map(() => ({ kind: 'file' })),
      }
      await wrapper.find('[type=file]').trigger('drop', { dataTransfer })
      await settle()
    },
  }
}

describe('utils', () => {
  it('knows what `accept` means', () => {
    expect(isAccepted({ name: 'a.PDF' }, '.pdf')).toBe(true)
    expect(isAccepted({ name: 'a.png', type: 'image/png' }, 'image/*')).toBe(true)
    expect(isAccepted({ name: 'a.png', type: 'image/png' }, 'image/jpeg, .gif')).toBe(false)
    // Without a type the name decides.
    expect(isAccepted({ name: 'a.heic' }, 'image/*')).toBe(true)
    expect(isAccepted({ name: 'a.exe' }, 'image/*')).toBe(false)
    // A name is not a type.
    expect(isAccepted({ name: 'image.png', type: 'text/html' }, 'image/*')).toBe(false)
    expect(isAccepted({ name: 'a' }, undefined)).toBe(true)
  })

  it('writes sizes', () => {
    expect(formatBytes(0)).toBe('0 byte')
    expect(formatBytes(1024)).toBe('1 kB')
    expect(formatBytes(2516582)).toBe('2.4 MB')
    expect(formatBytes(1048575)).toBe('1 MB')
    expect(formatBytes(2516582, 'tr')).toBe('2,4 MB')
  })
})

describe('mFileUpload', () => {
  it('takes one file, and the next one in its place', async () => {
    const { drop, last, names } = upload()
    await drop(file('a.txt'))
    expect(last().name).toBe('a.txt')
    await drop(file('b.txt'))
    expect(names()).toEqual(['b.txt'])
  })

  it('adds to a list, without doubles', async () => {
    const { drop, last } = upload({ multiple: true })
    await drop(file('a.txt'), file('b.txt'))
    await drop(file('b.txt'), file('c.txt'))
    expect(last().map((item: File) => item.name)).toEqual(['a.txt', 'b.txt', 'c.txt'])
  })

  it('refuses what does not fit, and says why', async () => {
    const { wrapper, drop, text, names } = upload({
      multiple: true,
      accept: '.txt',
      maxSize: 2048,
      maxFiles: 1,
    })
    await drop(file('$&.exe'), file('big.txt', 5000), file('a.txt'), file('b.txt'))
    expect(names()).toEqual(['a.txt'])
    expect((wrapper.emitted('reject')![0] as any)[0].map((item: any) => item.reason)).toEqual(['type', 'size', 'count'])
    expect(text()).toContain('This type of file is not possible: $&.exe')
    expect(text()).toContain('Larger than 2 kB: big.txt')
    expect(text()).toContain('No room for b.txt. The limit is 1.')
    await wrapper.find('[data-mz-remove]').trigger('click')
    expect(text()).not.toContain('No room')
  })

  it('does not lose a file to one that does not fit', async () => {
    const { drop, names } = upload({ accept: '.txt' })
    await drop(file('a.txt'))
    await drop(file('b.exe'))
    expect(names()).toEqual(['a.txt'])
  })

  it('removes a file and keeps focus in the list', async () => {
    const { wrapper, names } = upload({
      'multiple': true,
      'modelValue': ['a', 'b'].map(name => ({ name })),
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    })
    const buttons = wrapper.findAll<HTMLElement>('[data-mz-remove]')
    expect(buttons[0]!.attributes('aria-label')).toBe('Remove a')
    buttons[0]!.element.focus()
    await buttons[0]!.trigger('click')
    await settle()
    expect(names()).toEqual(['b'])
    expect(document.activeElement!.getAttribute('aria-label')).toBe('Remove b')
  })

  it('cannot be changed when it is disabled or readonly', async () => {
    const off = upload({ disabled: true })
    await off.drop(file('a.txt'))
    expect(off.last()).toBeUndefined()
    const readonly = upload({
      readonly: true,
      modelValue: { name: 'a.txt' },
    })
    expect(readonly.wrapper.find('[type=file]').exists()).toBe(false)
    expect(readonly.wrapper.find('[data-mz-remove]').exists()).toBe(false)
  })

  it('shows pictures, and gives their addresses back', async () => {
    const { wrapper, drop } = upload()
    await drop(file('a.png'))
    expect(wrapper.find('li img').attributes('src')).toBe('blob:0')
    await drop(file('b.png'))
    expect(given).toEqual(['blob:1'])
    wrapper.unmount()
    expect(given).toEqual([])
  })

  it('takes pasted files', async () => {
    const { wrapper, last } = upload()
    await wrapper.find('[type=file]').trigger('paste', {
      clipboardData: {
        files: [
          file('a.png'),
        ],
      },
    })
    expect(last().name).toBe('a.png')
  })

  it('hands its slot what it needs', async () => {
    const { wrapper, drop } = upload({ hideFiles: true }, {
      default: ({ files, preview }: any) => h('p', `${files.length} ${preview}`),
    })
    await drop(file('a.png'))
    expect(wrapper.find('p').text()).toBe('1 blob:0')
    expect(wrapper.find('li').exists()).toBe(false)
  })

  describe('with `upload`', () => {
    function server() {
      const calls: { file: File, context: UploadContext, resolve: (value?: any) => void, reject: (error: unknown) => void }[] = []
      return {
        calls,
        upload: (sent: File, context: UploadContext) => new Promise<any>((resolve, reject) => calls.push({ file: sent, context, resolve, reject })),
      }
    }

    it('sends three at a time and takes the answers', async () => {
      const { calls, upload: send } = server()
      const { wrapper, drop, last } = upload({ multiple: true, upload: send })
      await drop(...['a', 'b', 'c', 'd'].map(name => file(name)))
      expect(calls.map(call => call.file.name)).toEqual(['a', 'b', 'c'])
      expect(wrapper.findAll('li')[3]!.text()).toContain('Waiting')
      calls[0]!.context.onProgress(0.5)
      await settle()
      expect(wrapper.find('[role=progressbar]').attributes('aria-valuenow')).toBe('50')
      calls[0]!.resolve({ name: 'a', id: 7 })
      await settle()
      expect(last()[0]).toEqual({ name: 'a', id: 7 })
      expect(calls).toHaveLength(4)
      calls.slice(1).forEach(call => call.resolve())
      await settle()
      expect(wrapper.emitted('uploading')).toEqual([
        [true],
        [false],
      ])
      expect(last()).toHaveLength(4)
    })

    it('can try again', async () => {
      const { calls, upload: send } = server()
      const { wrapper, drop, text } = upload({
        upload: send,
        failedMessage: (error: unknown) => `Sorry, ${error}`,
      })
      await drop(file('a'))
      calls[0]!.reject('no')
      await settle()
      expect(text()).toContain('Sorry, no')
      await wrapper.findAll('li button')[0]!.trigger('click')
      expect(calls).toHaveLength(2)
      calls[1]!.resolve()
      await settle()
      expect(wrapper.find('li').attributes('data-status')).toBe('done')
    })

    it('stops when a file is removed, and when it goes away', async () => {
      const { calls, upload: send } = server()
      const { wrapper, drop, last } = upload({ multiple: true, upload: send })
      await drop(file('a'), file('b'))
      await wrapper.find('[data-mz-remove]').trigger('click')
      await settle()
      expect(calls.map(call => call.context.signal.aborted)).toEqual([true, false])
      // An answer that comes too late is ignored.
      calls[0]!.resolve({ name: 'late' })
      await settle()
      expect(last().map((item: File) => item.name)).toEqual(['b'])
      wrapper.unmount()
      expect(calls[1]!.context.signal.aborted).toBe(true)
    })
  })
})

describe('mFileIcon', () => {
  it('shows the format in the colour of its kind', () => {
    const icon = (props: object) => mount(MFileIcon, {
      ...withMuz(),
      props,
    })
    expect(icon({ name: 'Report.final.pdf' }).text()).toBe('PDF')
    expect(icon({ name: 'Report.final.pdf' }).classes()).toContain('tone-error')
    expect(icon({ format: 'csv' }).classes()).toContain('tone-success')
    expect(icon({ name: '.env' }).text()).toBe('')
  })
})
