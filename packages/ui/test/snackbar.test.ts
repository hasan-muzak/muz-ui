import type { SnackbarQueue } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, createSnackbarQueue, MSnackbar, MSnackbarHost, useSnackbar } from '../src/runtime'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
})

function bars(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>('[data-mz-snackbar]'),
  ]
}
const titles = (): string[] => bars().map(el => el.querySelector('[data-variant]')!.textContent!.replace('close', '').trim())
async function wait(ms = 0): Promise<void> {
  await vi.advanceTimersByTimeAsync(ms)
  await nextTick()
}
async function host(props = {}, slots = {}): Promise<SnackbarQueue> {
  const queue = createSnackbarQueue()
  mount(MSnackbarHost, {
    props: { queue, ...props },
    slots,
    ...withMuz(),
  })
  await wait()
  return queue
}

describe('snackbar queue', () => {
  it('shows as many as there is room for, and the next when one leaves', async () => {
    const queue = await host({ max: 2, duration: 1000 })
    for (const name of ['a', 'b', 'c', 'd'])
      queue.show(name)
    await wait()
    expect(titles()).toEqual(['a', 'b'])
    await wait(1010)
    expect(titles()).toEqual(['c', 'd'])
    await wait(1010)
    expect(document.querySelector('[role="region"]')).toBeNull()
  })

  it('lets an error pass others that wait', async () => {
    const queue = await host({ max: 1, duration: 1000 })
    queue.show('a')
    queue.show('b')
    queue.error('wrong')
    queue.error('also wrong')
    for (const title of ['a', 'wrong', 'also wrong', 'b']) {
      await wait()
      expect(titles()).toEqual([
        title === 'a' || title === 'b'
          ? title
          : `error${title}`,
      ])
      await wait(1010)
    }
  })

  it('starts the time again instead of repeating a message', async () => {
    const queue = await host({ duration: 1000 })
    const first = queue.show('Saved')
    await wait(800)
    expect(queue.show('Saved').id).toBe(first.id)
    await wait(800)
    expect(titles()).toEqual(['Saved'])
    await wait(300)
    expect(titles()).toEqual([])
    // With something to press, each one is about something else.
    queue.show('Deleted', {
      action: { label: 'Undo' },
    })
    queue.show('Deleted', {
      action: { label: 'Undo' },
    })
    await wait()
    expect(bars()).toHaveLength(2)
  })

  it('replaces a message with the same id', async () => {
    const queue = await host()
    queue.warning('Offline', { id: 'net', duration: false })
    await wait(60_000)
    expect(titles()).toEqual(['warningOffline'])
    queue.success('Online', { id: 'net' })
    await wait()
    expect(titles()).toEqual(['check_circleOnline'])
    await wait(5010)
    expect(titles()).toEqual([])
  })

  it('says why it closed', async () => {
    const queue = await host({ duration: 1000, max: 4 })
    const undo = vi.fn()
    const reasons: Record<string, string> = {}
    const onClose = (name: string) => ({
      onClose: (reason: string) => {
        reasons[name] = reason
      },
    })
    queue.show('timeout', onClose('timeout'))
    queue.show('dismiss', {
      closable: true,
      ...onClose('dismiss'),
    })
    queue.show('action', {
      action: { label: 'Undo', onClick: undo },
      ...onClose('action'),
    })
    const handle = queue.show('close', onClose('close'))
    const waiting = queue.show('waiting', onClose('waiting'))
    await wait()
    bars()[1]!.querySelector('button')!.click()
    bars()[2]!.querySelector('button')!.click()
    waiting.close()
    handle.close()
    await expect(handle.closed).resolves.toBe('close')
    await wait(1010)
    expect(reasons).toEqual({
      timeout: 'timeout',
      dismiss: 'dismiss',
      action: 'action',
      close: 'close',
      waiting: 'close',
    })
    expect(undo).toHaveBeenCalledOnce()
  })

  it('stays when an action prevents it, and twice as long when there is one', async () => {
    const queue = await host({ duration: 1000 })
    queue.show('a', {
      action: {
        label: 'Check',
        onClick: event => event.preventDefault(),
      },
    })
    await wait()
    bars()[0]!.querySelector('button')!.click()
    await wait(1500)
    expect(bars()).toHaveLength(1)
    await wait(600)
    expect(bars()).toHaveLength(0)
  })

  it('follows a promise, and tells the result to someone who closed it', async () => {
    const queue = await host({ duration: 1000 })
    let resolve!: (value: number) => void
    const promise = new Promise<number>((done) => {
      resolve = done
    })
    expect(queue.promise(promise, {
      loading: 'Saving',
      success: n => `Saved ${n}`,
      error: 'No',
    })).toBe(promise)
    await wait(10_000)
    expect(titles()).toEqual(['Saving'])
    resolve(3)
    await wait()
    expect(titles()).toEqual(['check_circleSaved 3'])
    await wait(1010)

    const failure = queue.promise(() => new Promise((_, reject) => setTimeout(reject, 500, new Error('full'))), {
      loading: 'Saving',
      success: 'Saved',
      error: error => (error as Error).message,
    })
    failure.catch(() => {})
    await wait()
    queue.clear()
    await wait()
    expect(titles()).toEqual([])
    await wait(510)
    expect(titles()).toEqual(['errorfull'])
    await expect(failure).rejects.toThrow('full')
  })

  it('forgets everything with clear, also what was never shown', async () => {
    const queue = await host({ max: 1 })
    queue.show('a')
    queue.show('b')
    queue.clear()
    await wait()
    expect(bars()).toHaveLength(0)
    queue.show('c')
    await wait()
    expect(titles()).toEqual(['c'])
  })

  it('is shown by one host, the last', async () => {
    const queue = createSnackbarQueue()
    queue.show('early')
    const options = withMuz()
    mount(MSnackbarHost, {
      props: { queue },
      ...options,
    })
    const second = mount(MSnackbarHost, {
      props: { queue },
      ...options,
    })
    await wait()
    expect(titles()).toEqual(['early'])
    second.unmount()
    await wait()
    expect(titles()).toEqual(['early'])
  })
})

describe('mSnackbarHost', () => {
  it('belongs to the app, in and outside components', async () => {
    const muz = createMuz({ syncRoot: false })
    let queue: SnackbarQueue | undefined
    mount(defineComponent(() => {
      queue = useSnackbar()
      return () => h(MSnackbarHost)
    }), {
      attachTo: document.body,
      global: {
        plugins: [muz],
      },
    })
    await wait()
    expect(queue).toBe(muz.snackbar)
    muz.snackbar.show('Hello')
    await wait()
    expect(titles()).toEqual(['Hello'])
    expect(() => useSnackbar()).toThrow('setup')
  })

  it('is a region above dialogs that a modal does not hide', async () => {
    const queue = await host({ position: 'top-end', class: 'top-14' })
    queue.show('a')
    await wait()
    const list = document.querySelector('ol')!
    expect(list.className).toContain('z-60')
    expect(list.className).toContain('top-14')
    expect(list.className).not.toContain('top-0')
    expect(list.closest('[role="region"]')!.getAttribute('aria-label')).toBe('Notifications (F8)')
    expect(list.closest('[aria-live]')).not.toBeNull()
  })

  it('gives focus back to where it was', async () => {
    const input = document.body.appendChild(document.createElement('input'))
    const queue = await host()
    queue.show('a', { closable: true })
    await wait()
    input.focus()
    const close = bars()[0]!.querySelector('button')!
    close.focus()
    close.click()
    await wait()
    expect(document.activeElement).toBe(input)
    input.remove()
  })

  it('passes data to its slots', async () => {
    const queue = await host({}, {
      title: ({ snackbar }: any) => h('b', `${snackbar.title} ${snackbar.data.n}`),
    })
    queue.show({
      title: 'Nr',
      data: { n: 7 },
    })
    await wait()
    expect(document.querySelector('[data-mz-snackbar] b')!.textContent).toBe('Nr 7')
  })

  it('renders nothing on the server and takes no messages there', async () => {
    vi.stubGlobal('window', undefined)
    const muz = createMuz({ syncRoot: false })
    const app = createSSRApp(defineComponent(() => {
      useSnackbar().show('a')
      return () => h(MSnackbarHost)
    }))
    app.use(muz)
    const html = await renderToString(app)
    vi.unstubAllGlobals()
    expect(html).toMatch(/^<!--.*-->$/)
  })
})

describe('mSnackbar', () => {
  it('has an icon for a status only', () => {
    const icon = (props: object): boolean => mount(MSnackbar, {
      props: { title: 'x', ...props },
      ...withMuz(),
    }).find('[data-mz-icon]').exists()
    expect(icon({})).toBe(false)
    expect(icon({ color: 'primary' })).toBe(false)
    expect(icon({ color: 'warning' })).toBe(true)
    expect(icon({ color: 'warning', icon: false })).toBe(false)
  })
})
