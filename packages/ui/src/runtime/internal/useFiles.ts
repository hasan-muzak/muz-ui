import type { Ref, ShallowRef } from 'vue'
import type { FileOptions, RejectedFile, UploadedFile, UploadItem } from '../components/file-upload/file-upload'
import { useDropZone } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, shallowReactive, shallowRef, toRaw, watch } from 'vue'
import { useMuzContext } from '../composables/useMuz'
import { formatBytes, isAccepted, kindOf } from '../utils/file'
import { onFormReset } from './formReset'
import { useUploads } from './useUploads'

type Model = UploadItem | UploadItem[] | null | undefined

/**
 * Files in a native file input, however they are shown: which ones are possible, sending
 * them, small pictures, dropping and pasting, and the form.
 */
export function useFiles(props: FileOptions & { disabled?: boolean, readonly?: boolean, error?: string, invalid?: boolean }, options: {
  model: Ref<Model>
  input: Readonly<ShallowRef<HTMLInputElement | null>>
  /** Where files are dropped. */
  zone: () => HTMLElement | null | undefined
  onReject: (files: RejectedFile[]) => void
  onUploading: (uploading: boolean) => void
}) {
  const { model, input } = options
  const { locale } = useMuzContext()
  const canChange = computed(() => !props.disabled && !props.readonly)

  /* ── The files ── */

  const files = computed<UploadItem[]>(() => {
    const { value } = model
    return Array.isArray(value)
      ? value
      : value
        ? [value]
        : []
  })
  const isFile = (item: UploadItem): item is File => typeof File !== 'undefined' && item instanceof File
  function setFiles(next: UploadItem[]): void {
    model.value = (props.multiple
      ? next
      : next[0] ?? null)
  }

  let keys = 0
  const keyOf = new WeakMap<object, number>()
  /** Two files can have the same name. */
  function key(item: UploadItem): number {
    const raw = toRaw(item)
    if (!keyOf.has(raw))
      keyOf.set(raw, keys++)
    return keyOf.get(raw)!
  }

  const rejected = shallowRef<RejectedFile[]>([])
  const isSame = (a: UploadItem, b: File): boolean => isFile(a) && a.name === b.name && a.size === b.size && a.lastModified === b.lastModified

  /** Takes those that fit. Also for files from somewhere else, such as the clipboard. */
  function add(added: Iterable<File>): void {
    if (!canChange.value)
      return
    const next = props.multiple
      ? [...files.value]
      : []
    const refused: RejectedFile[] = []
    const room = props.multiple
      ? props.maxFiles ?? Infinity
      : 1
    for (const file of added) {
      // Choosing the same one again is not a mistake to complain about.
      if (next.some(item => isSame(item, file)))
        continue
      const reason = !isAccepted(file, props.accept)
        ? 'type'
        : file.size > (props.maxSize ?? Infinity)
          ? 'size'
          : next.length >= room
            ? 'count'
            : undefined
      if (reason)
        refused.push({ file, reason })
      else
        next.push(file)
    }
    rejected.value = refused
    if (refused.length)
      options.onReject(refused)
    // A file that does not fit does not take the place of one that does.
    if (next.length > (props.multiple ? files.value.length : 0))
      setFiles(next)
  }

  const complaints = computed(() => (['type', 'size', 'count'] as const).flatMap((reason) => {
    const names = rejected.value.filter(item => item.reason === reason).map(item => item.file.name)
    if (!names.length)
      return []
    const values = {
      name: new Intl.ListFormat(locale.value).format(names),
      max: reason === 'size'
        ? formatBytes(props.maxSize ?? 0, locale.value)
        : new Intl.NumberFormat(locale.value).format(props.multiple
            ? props.maxFiles ?? 0
            : 1),
    }
    // A function, because `$&` in a file name means something in a string.
    return [
      (props[`${reason}Message`] ?? '').replace(/\{(name|max)\}/g, (_, part: 'name' | 'max') => values[part]),
    ]
  }))

  /* ── Sending ── */

  const { isBusy, stateOf, retry } = useUploads({
    items: () => files.value,
    upload: () => props.upload,
    failed: error => typeof props.failedMessage === 'function'
      ? props.failedMessage(error)
      : props.failedMessage ?? '',
    replace: (file, uploaded: UploadedFile) => {
      // The row stays the same one.
      keyOf.set(toRaw(uploaded), key(file))
      setFiles(files.value.map(item => item === file
        ? uploaded
        : item))
    },
  })
  watch(isBusy, options.onUploading)

  /* ── Pictures ── */

  /** Addresses of the pictures that are only here. The browser keeps each file until its address is given back. */
  const urls = shallowReactive(new Map<File, string>())
  onMounted(() => watch(files, (items) => {
    for (const [file, url] of [...urls]) {
      if (!items.includes(file)) {
        URL.revokeObjectURL(url)
        urls.delete(file)
      }
    }
    for (const item of items) {
      if (isFile(item) && !urls.has(item) && kindOf(item.name) === 'image')
        urls.set(item, URL.createObjectURL(item))
    }
  }, { immediate: true }))
  onBeforeUnmount(() => urls.forEach(url => URL.revokeObjectURL(url)))

  /** Not every browser can show every kind of picture. */
  const broken = shallowReactive(new Set<string>())
  function previewOf(item: UploadItem | undefined): string | undefined {
    if (!item || kindOf(item.name) !== 'image')
      return undefined
    const url = isFile(item)
      ? urls.get(item)
      : item.url
    return url && !broken.has(url)
      ? url
      : undefined
  }

  /* ── The native input ── */

  const nativeError = shallowRef<string>()
  const message = computed(() => props.error || nativeError.value)
  const isInvalid = computed(() => !!props.invalid || !!message.value)
  const initial = model.value

  /** It has the files for the form, also those that were dropped. */
  function sync(): void {
    const el = input.value
    if (!el)
      return
    const own = files.value.filter(isFile)
    if (own.length !== el.files?.length || own.some((file, index) => file !== el.files![index])) {
      if (own.length && typeof DataTransfer !== 'undefined') {
        const transfer = new DataTransfer()
        own.forEach(file => transfer.items.add(file))
        el.files = transfer.files
      }
      else if (!own.length) {
        el.value = ''
      }
    }
    if (nativeError.value !== undefined)
      nativeError.value = el.validity.valid ? undefined : el.validationMessage
  }
  onMounted(() => {
    // Chosen before the page was ready.
    if (input.value?.files?.length && !files.value.length)
      add([...input.value.files])
    watch(files, () => nextTick(sync), { immediate: true })
  })
  onFormReset(() => input.value, () => {
    rejected.value = []
    nativeError.value = undefined
    model.value = (Array.isArray(initial)
      ? [...initial]
      : initial ?? (props.multiple
        ? []
        : null))
    nextTick(sync)
  })

  function onChange(): void {
    const chosen = [
      ...input.value?.files ?? [],
    ]
    if (chosen.length)
      add(chosen)
    // What was not taken must leave the input as well.
    nextTick(sync)
  }
  function onClick(event: MouseEvent): void {
    if (!canChange.value)
      event.preventDefault()
  }
  function onInvalid(event: Event): void {
    const el = input.value!
    event.preventDefault()
    nativeError.value = el.validationMessage
    if (el.form?.querySelector(':is(input, select, textarea):invalid') === el)
      el.focus()
  }
  function onPaste(event: ClipboardEvent): void {
    const pasted = [
      ...event.clipboardData?.files ?? [],
    ]
    if (pasted.length && canChange.value) {
      event.preventDefault()
      add(pasted)
    }
  }

  /* ── Dropping ── */

  const { isOverDropZone } = useDropZone(computed(options.zone), {
    // A folder is not a file, and a link or text that is dragged is none either.
    checkValidity: items => canChange.value && [...items].some(item => item.kind === 'file'),
    // Or the browser would leave the page to show the file.
    preventDefaultForUnhandled: true,
    onDrop: (dropped, event) => {
      const folders = new Set([
        ...event.dataTransfer?.items ?? [],
      ]
        .filter(item => item.webkitGetAsEntry?.()?.isDirectory)
        .map(item => item.getAsFile()?.name))
      if (dropped)
        add(dropped.filter(file => !folders.has(file.name)))
    },
  })

  return {
    canChange,
    files,
    setFiles,
    isFile,
    key,
    add,
    /** Takes files out. */
    take(...items: UploadItem[]): void {
      if (!canChange.value)
        return
      rejected.value = []
      setFiles(files.value.filter(item => !items.includes(item)))
    },
    complaints,
    isBusy,
    stateOf,
    retry,
    previewOf,
    /** The picture cannot be shown. */
    onBroken: (url: string) => broken.add(url),
    message,
    isInvalid,
    isDragging: computed(() => isOverDropZone.value && canChange.value),
    /** For the native input. */
    listeners: { onChange, onClick, onInvalid },
    onPaste,
  }
}
