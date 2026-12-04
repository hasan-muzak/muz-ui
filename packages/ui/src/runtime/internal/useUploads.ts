import type { UploadedFile, UploadFunction, UploadItem, UploadStatus } from '../components/file-upload/file-upload'
import { computed, onBeforeUnmount, onMounted, reactive, shallowReactive, watch } from 'vue'

export interface UploadState {
  status: UploadStatus
  /** From 0 to 1. Nothing until the app's function says how far it is. */
  progress?: number
  error?: string
}

const AT_ONCE = 3
const IDLE: UploadState = { status: 'idle' }

/** Sends the files in `items` one after another, and stops those that are taken out. */
export function useUploads(options: {
  items: () => UploadItem[]
  upload: () => UploadFunction | undefined
  failed: (error: unknown) => string
  /** The server's answer takes the place of the file. */
  replace: (file: File, uploaded: UploadedFile) => void
}) {
  const states = shallowReactive(new Map<File, UploadState>())
  const running = new Map<File, AbortController>()

  const isBusy = computed(() => [
    ...states.values(),
  ].some(state => state.status === 'waiting' || state.status === 'uploading'))

  async function send(file: File, state: UploadState, upload: UploadFunction): Promise<void> {
    const controller = new AbortController()
    running.set(file, controller)
    state.status = 'uploading'
    try {
      const uploaded = await upload(file, {
        signal: controller.signal,
        onProgress: (fraction) => {
          state.progress = Math.min(1, Math.max(0, fraction || 0))
        },
      })
      if (controller.signal.aborted)
        return
      state.status = 'done'
      state.progress = 1
      if (uploaded)
        options.replace(file, uploaded)
    }
    catch (error) {
      if (controller.signal.aborted)
        return
      state.status = 'error'
      state.error = options.failed(error)
    }
    finally {
      // It can have been taken out and put back in since.
      if (running.get(file) === controller)
        running.delete(file)
      next()
    }
  }
  function next(): void {
    const upload = options.upload()
    if (!upload)
      return
    for (const [file, state] of states) {
      if (running.size >= AT_ONCE)
        return
      if (state.status === 'waiting')
        send(file, state, upload)
    }
  }
  function start(file: File): void {
    states.set(file, reactive<UploadState>({ status: 'waiting' }))
    next()
  }
  function stop(file: File): void {
    states.delete(file)
    running.get(file)?.abort()
    running.delete(file)
  }

  onMounted(() => watch(options.items, (items) => {
    const files = new Set(items.filter(item => item instanceof File))
    for (const file of [
      ...states.keys(),
    ]) {
      if (!files.has(file))
        stop(file)
    }
    if (options.upload()) {
      for (const file of files) {
        if (!states.has(file))
          start(file)
      }
    }
    next()
  }, { immediate: true }))
  onBeforeUnmount(() => {
    for (const file of [
      ...states.keys(),
    ])
      stop(file)
  })

  return {
    isBusy,
    stateOf: (item: UploadItem): UploadState => states.get(item as File) ?? IDLE,
    retry: start,
  }
}
