import type { ShallowRef } from 'vue'
import type { SnackbarCloseReason, SnackbarProps } from './snackbar'
import { shallowRef } from 'vue'

/** One snackbar: the props of `MSnackbar`, and how long it stays. */
export interface SnackbarOptions extends SnackbarProps {
  /** Showing another one with the same `id` replaces this one where it is. */
  id?: string
  /** Milliseconds on the screen. `false` keeps it there until it is closed. The host's `duration` when not set. */
  duration?: number | false
  /** It was closed, or left the queue before it was ever shown. */
  onClose?: (reason: SnackbarCloseReason) => void
  /** Anything the host's slots need. */
  data?: Record<string, unknown>
}

export interface SnackbarHandle {
  id: string
  /** Change it and start its time again. */
  update: (options: SnackbarOptions) => void
  close: () => void
  /** Resolves when it closes, with the reason. */
  closed: Promise<SnackbarCloseReason>
}

type Message = string | SnackbarOptions

export interface SnackbarPromiseMessages<T> {
  loading: Message
  success: Message | ((value: T) => Message)
  error: Message | ((error: unknown) => Message)
}

export interface SnackbarQueue {
  /** Show a message, or put it in the queue when enough are shown: `show('Saved')`, `show('Deleted', { action })`. */
  show: (message: Message, options?: SnackbarOptions) => SnackbarHandle
  /** `show` with `color: 'success'`. */
  success: (message: Message, options?: SnackbarOptions) => SnackbarHandle
  /** `show` with `color: 'error'`. It goes before other messages that wait, and is read out at once. */
  error: (message: Message, options?: SnackbarOptions) => SnackbarHandle
  /** `show` with `color: 'warning'`. */
  warning: (message: Message, options?: SnackbarOptions) => SnackbarHandle
  /** `show` with `color: 'info'`. */
  info: (message: Message, options?: SnackbarOptions) => SnackbarHandle
  /** One snackbar that follows a promise, or a function that returns one. Returns the promise. */
  promise: <T>(promise: Promise<T> | (() => Promise<T>), messages: SnackbarPromiseMessages<T>) => Promise<T>
  /** Change a snackbar that is shown or waits, and start its time again. */
  update: (id: string, options: SnackbarOptions) => void
  close: (id: string) => void
  /** Close all, and forget those that wait. */
  clear: () => void
}

/** A snackbar on its way through the queue. Replaced by a new object when it changes. */
export interface SnackbarEntry {
  /** Never used twice, unlike the id. */
  key: number
  id: string
  options: SnackbarOptions
  state: 'waiting' | 'open' | 'closing'
  /** Goes up with every change. */
  revision: number
}

/** What the host needs of a queue. Not exported. */
export interface SnackbarStore {
  entries: ShallowRef<SnackbarEntry[]>
  /** The hosts on the page. The last one shows the queue, so that a new layout can take over from the old one. */
  hosts: ShallowRef<symbol[]>
  /** Let as many in as there is room for. */
  admit: (max: number) => void
  close: (key: number, reason: SnackbarCloseReason) => void
  /** Its exit animation is over. */
  remove: (key: number) => void
}
const stores = new WeakMap<SnackbarQueue, SnackbarStore>()
export const storeOf = (queue: SnackbarQueue): SnackbarStore => stores.get(queue)!

function toOptions(message: Message): SnackbarOptions {
  return typeof message === 'string'
    ? { title: message }
    : message
}

/** Says the same and does nothing else, so one of them is enough. */
function isRepeat(a: SnackbarOptions, b: SnackbarOptions): boolean {
  const isPlain = (options: SnackbarOptions): boolean => !options.action && !options.onClose && !options.data && !options.loading
  return isPlain(a) && isPlain(b) && a.title === b.title && a.description === b.description && a.color === b.color
}

/**
 * A list of snackbars for one `MSnackbarHost`. The app has one already:
 * `useSnackbar()`. Make another for messages that belong in another place.
 */
export function createSnackbarQueue(): SnackbarQueue {
  const entries = shallowRef<SnackbarEntry[]>([])
  const hosts = shallowRef<symbol[]>([])
  const settle = new Map<number, (reason: SnackbarCloseReason) => void>()
  const closed = new Map<number, Promise<SnackbarCloseReason>>()
  let last = 0
  let checked = false

  const replace = (entry: SnackbarEntry, change: Partial<SnackbarEntry>): void => {
    entries.value = entries.value.map(other => other.key === entry.key
      ? {
          ...entry,
          ...change,
        }
      : other)
  }
  const find = (id: string): SnackbarEntry | undefined => entries.value.find(entry => entry.id === id && entry.state !== 'closing')

  function closeEntry(entry: SnackbarEntry | undefined, reason: SnackbarCloseReason): void {
    if (!entry || entry.state === 'closing')
      return
    entry.state === 'open'
      ? replace(entry, { state: 'closing' })
      : entries.value = entries.value.filter(other => other.key !== entry.key)
    settle.get(entry.key)?.(reason)
    settle.delete(entry.key)
    closed.delete(entry.key)
    entry.options.onClose?.(reason)
  }

  function add(options: SnackbarOptions): SnackbarEntry {
    const existing = options.id === undefined
      ? entries.value.find(entry => entry.state !== 'closing' && isRepeat(entry.options, options))
      : find(options.id)
    if (existing) {
      replace(existing, { options, revision: existing.revision + 1 })
      return existing
    }

    const key = ++last
    const entry: SnackbarEntry = {
      key,
      id: options.id ?? `snackbar-${key}`,
      options,
      state: 'waiting',
      revision: 0,
    }
    closed.set(key, new Promise(resolve => settle.set(key, resolve)))
    // An error does not wait behind a row of good news.
    const before = options.color === 'error'
      ? entries.value.findIndex(other => other.state === 'waiting' && other.options.color !== 'error')
      : -1
    entries.value = before < 0
      ? [...entries.value, entry]
      : entries.value.toSpliced(before, 0, entry)
    return entry
  }

  function show(message: Message, more?: SnackbarOptions): SnackbarHandle {
    const options = {
      ...toOptions(message),
      ...more,
    }
    // Nobody sees it on the server, and the queue does not travel to the browser.
    if (typeof window === 'undefined') {
      return {
        id: options.id ?? '',
        update() {},
        close() {},
        closed: new Promise(() => {}),
      }
    }

    const { id, key } = add(options)
    if (!checked) {
      checked = true
      setTimeout(() => {
        if (!hosts.value.length)
          console.warn('[@badelellc/ui] A snackbar is waiting, but there is no <MSnackbarHost /> on the page. Put one in your root component.')
      }, 3000)
    }
    return {
      id,
      update: options => update(id, options),
      close: () => closeEntry(entries.value.find(entry => entry.key === key), 'close'),
      closed: closed.get(key)!,
    }
  }

  function update(id: string, options: SnackbarOptions): void {
    const entry = find(id)
    if (entry) {
      replace(entry, {
        options: {
          ...entry.options,
          ...options,
        },
        revision: entry.revision + 1,
      })
    }
  }

  const withColor = (color: SnackbarOptions['color']) => (message: Message, options?: SnackbarOptions): SnackbarHandle =>
    show({
      color,
      ...toOptions(message),
      ...options,
    })

  const queue: SnackbarQueue = {
    show,
    success: withColor('success'),
    error: withColor('error'),
    warning: withColor('warning'),
    info: withColor('info'),
    promise(source, messages) {
      const promise = typeof source === 'function'
        ? source()
        : source
      const { id } = show(messages.loading, { loading: true })
      const finish = (color: SnackbarOptions['color'], message: Message): void => {
        const options = {
          loading: false,
          color,
          ...toOptions(message),
        }
        // The result is news, also to someone who closed the first message.
        find(id)
          ? update(id, options)
          : show({ ...options, id })
      }
      promise.then(
        value => finish('success', typeof messages.success === 'function'
          ? messages.success(value)
          : messages.success),
        error => finish('error', typeof messages.error === 'function'
          ? messages.error(error)
          : messages.error),
      )
      return promise
    },
    update,
    close: id => closeEntry(find(id), 'close'),
    clear() {
      // Those that wait first, or they would be let in.
      for (const state of ['waiting', 'open']) {
        for (const entry of entries.value.filter(entry => entry.state === state))
          closeEntry(entry, 'close')
      }
    },
  }
  stores.set(queue, {
    entries,
    hosts,
    admit(max) {
      let room = max - entries.value.filter(entry => entry.state !== 'waiting').length
      if (room <= 0 || !entries.value.some(entry => entry.state === 'waiting'))
        return
      entries.value = entries.value.map(entry => entry.state === 'waiting' && room-- > 0
        ? { ...entry, state: 'open' }
        : entry)
    },
    close: (key, reason) => closeEntry(entries.value.find(entry => entry.key === key), reason),
    remove(key) {
      entries.value = entries.value.filter(entry => entry.key !== key || entry.state !== 'closing')
    },
  })
  return queue
}
