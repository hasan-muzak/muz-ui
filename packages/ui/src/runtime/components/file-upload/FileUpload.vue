<script setup lang="ts" generic="T extends UploadItem | UploadItem[] | null">
import type { FileUploadProps, RejectedFile, UploadedFile, UploadItem, UploadStatus } from './file-upload'
import { useDropZone } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, shallowReactive, shallowRef, toRaw, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { onFormReset } from '../../internal/formReset'
import { useUploads } from '../../internal/useUploads'
import { formatBytes, isAccepted, kindOf } from '../../utils/file'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MButton from '../button/Button.vue'
import MFileIcon from '../file-icon/FileIcon.vue'
import MIcon from '../icon/Icon.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MProgressCircle from '../progress-circle/ProgressCircle.vue'
import MProvider from '../provider/Provider.vue'
import { fileUploadMaterial } from './file-upload.material'
import { fileUploadNormal } from './file-upload.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FileUploadProps>(), {
  variant: 'area',
  color: 'primary',
  size: 'md',
  icon: 'cloud_upload',
  browseLabel: 'Browse files',
  browseVariant: 'text',
  progress: 'bar',
  removeLabel: 'Remove',
  retryLabel: 'Try again',
  waitingLabel: 'Waiting',
  failedMessage: 'Upload failed',
  typeMessage: 'This type of file is not possible: {name}',
  sizeMessage: 'Larger than {max}: {name}',
  countMessage: 'No room for {name}. The limit is {max}.',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Files that were not taken, with the `reason`: `type`, `size` or `count`. */
  reject: [files: RejectedFile[]]
  /** Whether files are being sent, to wait with a button for example. */
  uploading: [uploading: boolean]
}>()
const slots = defineSlots<{
  /** Replaces what is in the box, and the box with it. Receives `files` and `dragging`, and of the first file the `preview`, `status` and `progress`. The whole slot is the button. */
  default?: (props: { files: UploadItem[], dragging: boolean, preview: string | undefined, status: UploadStatus, progress: number | undefined }) => unknown
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** Replaces what is in each row of the list. */
  file?: (props: { file: UploadItem, status: UploadStatus, progress: number | undefined, error: string | undefined, preview: string | undefined, remove: () => void, retry: () => void }) => unknown
}>()
/** The file, or with `multiple` a list. They are `File`s, or objects with a `name` for what is on the server. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MFileUpload')
const attrs = useAttrs()
const { locale } = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: fileUploadMaterial, normal: fileUploadNormal })
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  custom: !!slots.default,
  readonly: !!props.readonly,
  disabled: !!props.disabled,
}))

const input = useTemplateRef<HTMLInputElement>('input')
const zone = useTemplateRef<HTMLElement>('zone')
const list = useTemplateRef<HTMLElement>('list')
const canChange = computed(() => !props.disabled && !props.readonly)

/* ── The files ── */

const files = computed<UploadItem[]>(() => {
  const value = model.value as UploadItem | UploadItem[] | null | undefined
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
    : next[0] ?? null) as T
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
    emit('reject', refused)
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

function remove(item: UploadItem): void {
  if (!canChange.value)
    return
  const index = files.value.indexOf(item)
  const hadFocus = list.value?.contains(document.activeElement)
  rejected.value = []
  setFiles(files.value.filter(other => other !== item))
  // Otherwise focus goes back to the top of the page.
  if (hadFocus) {
    nextTick(() => {
      const buttons = list.value?.querySelectorAll<HTMLElement>('[data-mz-remove]')
      const target = buttons?.[Math.min(index, buttons.length - 1)] ?? input.value
      target?.focus()
    })
  }
}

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
watch(isBusy, value => emit('uploading', value))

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

const rows = computed(() => files.value.map((item) => {
  const state = stateOf(item)
  const size = typeof item.size === 'number'
    ? formatBytes(item.size, locale.value)
    : undefined
  const percent = state.status === 'uploading' && state.progress !== undefined
    ? new Intl.NumberFormat(locale.value, { style: 'percent' }).format(state.progress)
    : undefined
  return {
    item,
    key: key(item),
    size,
    percent,
    status: props.upload && !isFile(item)
      ? 'done' as const
      : state.status,
    progress: state.progress,
    error: state.error,
    url: isFile(item)
      ? undefined
      : item.url,
    preview: previewOf(item),
    /** Beside the size. With a bar the percentage is after the bar. */
    note: state.status === 'waiting'
      ? props.waitingLabel
      : props.progress === 'circle'
        ? percent
        : undefined,
  }
}))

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
      : null)) as T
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

const { isOverDropZone } = useDropZone(zone, {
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

defineExpose({
  /** The native input. */
  input,
  /** Open the window to choose files. Only during a click or key press. */
  open: () => input.value?.click(),
  /** Take these files, if they fit. */
  add,
  focus: () => input.value?.focus(),
})
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.root, props.class] })"
    :style="attrs.style as string"
    :data-invalid="isInvalid ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :data-mz-motion="motionAttr"
    @paste="onPaste"
  >
    <MProvider local :disable-animation="props.disableAnimation">
      <label v-if="$slots.label || props.label" :id="`${id}-label`" :for="id" :class="ui.label({ class: props.ui?.label })">
        <slot name="label">{{ props.label }}</slot><span v-if="props.required" aria-hidden="true" class="text-error"> *</span>
      </label>

      <div
        v-if="!props.readonly || $slots.default"
        ref="zone"
        :class="ui.zone({ class: [props.radius && RADIUS_CLASS[props.radius], props.ui?.zone] })"
        :data-dragging="isOverDropZone && canChange ? '' : undefined"
        :data-disabled="canChange ? undefined : ''"
      >
        <!-- An empty title, or the browser shows "No file chosen" next to the pointer. -->
        <input
          v-bind="{ ...attrs, style: undefined }"
          :id="id"
          ref="input"
          type="file"
          title=""
          :name="props.upload ? undefined : props.name"
          :accept="props.accept"
          :multiple="props.multiple"
          :required="props.required && !files.length"
          :disabled="props.disabled || props.readonly"
          :aria-labelledby="attrs['aria-label'] ? undefined : `${$slots.label || props.label ? `${id}-label ` : ''}${id}-browse`"
          :aria-describedby="[attrs['aria-describedby'], props.hint && !$slots.default && `${id}-hint`, `${id}-support`].filter(Boolean).join(' ')"
          :aria-invalid="isInvalid ? 'true' : undefined"
          :class="ui.input()"
          @change="onChange"
          @click="onClick"
          @invalid="onInvalid"
        >
        <template v-if="$slots.default">
          <span :id="`${id}-browse`" class="sr-only">{{ props.browseLabel }}</span>
          <slot :files="files" :dragging="isOverDropZone && canChange" :preview="previewOf(files[0])" :status="rows[0]?.status ?? 'idle'" :progress="rows[0]?.progress" />
        </template>
        <template v-else>
          <MIcon v-if="props.icon && props.variant !== 'button'" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
          <span v-if="props.variant !== 'button'" aria-hidden="true" :class="ui.text({ class: !props.hint && 'pointer-coarse:hidden' })">
            <span :class="ui.title({ class: props.ui?.title })">{{ props.title ?? (props.multiple ? 'Drop files here' : 'Drop a file here') }}</span>
            <span v-if="props.hint" :id="`${id}-hint`" :class="ui.hint({ class: props.ui?.hint })">{{ props.hint }}</span>
          </span>
          <!-- It only looks like a button. The input above it is the real one. -->
          <MButton
            :id="`${id}-browse`"
            as="span"
            aria-hidden="true"
            :variant="props.browseVariant"
            tabindex="-1"
            :size="props.size === 'lg' ? 'md' : 'sm'"
            :icon="props.variant === 'button' && props.icon ? props.icon : undefined"
            :disabled="props.disabled"
            :class="ui.button()"
          >
            {{ props.browseLabel }}
          </MButton>
          <span v-if="props.variant === 'button' && props.hint" :id="`${id}-hint`" aria-hidden="true" :class="ui.hint({ class: props.ui?.hint })">{{ props.hint }}</span>
        </template>
      </div>

      <div :id="`${id}-support`" aria-live="polite" :class="ui.support({ class: props.ui?.support })">
        <div v-for="text in message ? [message, ...complaints] : complaints" :key="text" :class="ui.error({ class: props.ui?.error })">
          <MIcon name="error" />
          <span>{{ text }}</span>
        </div>
        <div v-if="!message && !complaints.length && ($slots.description || props.description)" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
      </div>

      <ul v-if="rows.length && !props.hideFiles" ref="list" role="list" :class="ui.list({ class: props.ui?.list })">
        <li v-for="row in rows" :key="row.key" :class="ui.file({ class: [props.radius && RADIUS_CLASS[props.radius === 'full' ? 'xl' : props.radius], props.ui?.file] })" :data-status="row.status">
          <slot
            name="file"
            :file="row.item"
            :status="row.status"
            :progress="row.progress"
            :error="row.error"
            :preview="row.preview"
            :remove="() => remove(row.item)"
            :retry="() => retry(row.item as File)"
          >
            <span :class="ui.thumb({ class: props.ui?.thumb })">
              <img v-if="row.preview" :src="row.preview" alt="" class="size-full object-cover" @error="broken.add(row.preview)">
              <MFileIcon v-else :name="row.item.name" :size="props.size" />
            </span>
            <div class="min-w-0 grow">
              <component
                :is="row.url ? 'a' : 'div'"
                :id="`${id}-${row.key}`"
                :href="row.url"
                :target="row.url ? '_blank' : undefined"
                :class="ui.name({ class: props.ui?.name })"
              >
                <bdi>{{ row.item.name }}</bdi>
              </component>
              <div v-if="row.status === 'error'" role="alert" :class="ui.meta({ class: ['text-error', props.ui?.meta] })">
                <MIcon name="error" />{{ row.error }}
              </div>
              <div v-else-if="row.size || row.note || row.status === 'uploading'" :class="ui.meta({ class: props.ui?.meta })">
                <MIcon v-if="row.status === 'done'" name="check_circle" class="text-success" /><bdi v-if="row.size" :class="ui.size({ class: props.ui?.size })">{{ row.size }}</bdi>
                <template v-if="row.note">
                  <span v-if="row.size" aria-hidden="true">·</span>
                  <bdi :class="row.status === 'waiting' ? 'truncate' : ui.size({ class: props.ui?.size })">{{ row.note }}</bdi>
                </template>
                <template v-if="row.status === 'uploading' && props.progress === 'bar'">
                  <MProgressBar :value="row.progress === undefined ? undefined : row.progress * 100" :color="props.color" :aria-labelledby="`${id}-${row.key}`" :class="ui.progress()" />
                  <bdi v-if="row.percent" aria-hidden="true" :class="ui.size({ class: ['min-w-[4ch] text-end', props.ui?.size] })">{{ row.percent }}</bdi>
                </template>
              </div>
            </div>
            <div v-if="canChange" :class="ui.actions()">
              <MButton v-if="row.status === 'error'" size="sm" variant="text" :aria-describedby="`${id}-${row.key}`" @click="retry(row.item as File)">
                {{ props.retryLabel }}
              </MButton>
              <span :class="ui.remove()">
                <MProgressCircle
                  v-if="props.progress === 'circle' && (row.status === 'uploading' || row.status === 'waiting')"
                  :size="28"
                  :value="row.status === 'waiting' ? 0 : row.progress === undefined ? undefined : row.progress * 100"
                  :color="props.color"
                  :aria-labelledby="`${id}-${row.key}`"
                  :class="ui.circle()"
                />
                <MButton data-mz-remove size="sm" variant="text" color="secondary" icon="close" :aria-label="`${props.removeLabel} ${row.item.name}`" @click="remove(row.item)" />
              </span>
            </div>
          </slot>
        </li>
      </ul>
    </MProvider>
  </div>
</template>
