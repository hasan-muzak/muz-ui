<script setup lang="ts" generic="T extends UploadItem | UploadItem[] | null">
import type { ButtonSlots } from '../button/button'
import type { RejectedFile, UploadItem } from '../file-upload/file-upload'
import type { ProgressCircleSlots } from '../progress-circle/progress-circle'
import type { TagSlots } from '../tag/tag'
import type { FileFieldProps } from './file-field'
import { computed, mergeProps, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Field from '../../internal/Field.vue'
import { useFiles } from '../../internal/useFiles'
import { formatBytes, splitName } from '../../utils/file'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MProgressCircle from '../progress-circle/ProgressCircle.vue'
import MRipple from '../ripple/Ripple.vue'
import MTag from '../tag/Tag.vue'
import { fileFieldMaterial } from './file-field.material'
import { fileFieldNormal } from './file-field.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FileFieldProps>(), {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  icon: 'attach_file',
  tags: true,
  showSize: true,
  clearable: true,
  clearLabel: 'Clear',
  removeLabel: 'Remove',
  retryLabel: 'Try again',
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
  /** The clear button was pressed. */
  clear: []
}>()
const slots = defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the icon before the files. A floating label on the line then stays up. */
  leading?: () => unknown
  /** At the end, in place of `trailingIcon`. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** Replaces the names or tags. Receives `files` and `remove`. */
  selection?: (props: { files: UploadItem[], remove: (file: UploadItem) => void }) => unknown
}>()
/** The file, or with `multiple` a list. They are `File`s, or objects with a `name` for what is on the server. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MFileField')
const attrs = useAttrs()
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)

const input = useTemplateRef<HTMLInputElement>('input')
const field = useTemplateRef<{ box: HTMLElement | null }>('field')
const { canChange, files, isFile, key, add, take, complaints, isBusy, stateOf, retry, previewOf, onBroken, message, isDragging, listeners, onPaste } = useFiles(props, {
  model,
  input,
  zone: () => field.value?.box,
  onReject: refused => emit('reject', refused),
  onUploading: uploading => emit('uploading', uploading),
})

/* ── What is shown ── */

const rows = computed(() => files.value.map((item) => {
  const [start, end] = splitName(item.name)
  const { status, progress, error } = stateOf(item)
  return {
    item,
    key: key(item),
    start,
    end,
    size: props.showSize && typeof item.size === 'number'
      ? formatBytes(item.size, locale.value)
      : undefined,
    preview: previewOf(item),
    status,
    progress,
    error,
  }
}))
const hasTags = computed(() => !!props.multiple && !!props.tags && rows.value.length > 0)
const shownTags = computed(() => rows.value.slice(0, props.maxTags ?? Infinity))
/** Files without a tag of their own. */
const moreTags = computed(() => rows.value.length - shownTags.value.length)
const tagSize = computed(() => props.size === 'lg'
  ? 'md'
  : 'sm')
const names = computed(() => new Intl.ListFormat(locale.value, { type: 'unit' }).format(files.value.map(file => file.name)))
const total = computed(() => files.value.reduce((sum, file) => sum + (file.size ?? 0), 0))
const counter = computed(() => {
  if (!props.counter)
    return undefined
  const number = new Intl.NumberFormat(locale.value)
  const count = number.format(files.value.length) + (props.multiple && props.maxFiles
    ? `/${number.format(props.maxFiles)}`
    : '')
  return total.value
    ? `${count} · ${formatBytes(total.value, locale.value)}`
    : count
})

const failed = computed(() => rows.value.filter(row => row.status === 'error'))
/** Of all that are being sent, in percent. Nothing as long as the app does not say. */
const progress = computed(() => {
  const own = rows.value.filter(row => row.status !== 'idle' && row.status !== 'error')
  return own.some(row => row.progress !== undefined)
    ? own.reduce((sum, row) => sum + (row.progress ?? 0), 0) / own.length * 100
    : undefined
})
const error = computed(() => [
  message.value,
  ...complaints.value,
  ...failed.value.map(row => props.multiple
    ? `${row.item.name}: ${row.error}`
    : row.error),
].filter(Boolean).join(' ') || undefined)

const recipe = useThemeRecipe({ material: fileFieldMaterial, normal: fileFieldNormal })
const ui = computed(() => recipe.value({ dragging: isDragging.value }))
// The tags', the circle's and the button's parts. Their roots are this one's `tag`, `progress` and `browse`.
const tagUi = computed(() => ({
  ...forwardUi<TagSlots>(props.ui, 'tag'),
  root: undefined,
}))
const progressUi = computed(() => ({
  ...forwardUi<ProgressCircleSlots>(props.ui, 'progress'),
  root: undefined,
}))
const browseUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'browse'),
  root: undefined,
}))
const settings = computed(() => ({
  ...props,
  ui: {
    ...props.ui,
    container: ui.value.container({ class: props.ui?.container }),
    outline: ui.value.outline({ class: props.ui?.outline }),
  },
}))
const picture = computed(() => props.multiple || slots.leading
  ? undefined
  : rows.value[0]?.preview)
const hasClear = computed(() => !!props.clearable && canChange.value && files.value.length > 0)

/* ── Choosing and removing ── */

function open(): void {
  if (canChange.value)
    input.value?.click()
}
function focus(): void {
  input.value?.focus()
}
function onBoxClick(event: MouseEvent): void {
  // Also the click that opens the window, which comes by here.
  if (!(event.target as Element).closest('a, button, input'))
    open()
}
function remove(item: UploadItem): void {
  take(item)
  focus()
}
function clear(): void {
  take(...files.value)
  emit('clear')
  focus()
}
function onKeydown(event: KeyboardEvent): void {
  if ((event.key !== 'Backspace' && event.key !== 'Delete') || !canChange.value || !files.value.length)
    return
  event.preventDefault()
  take(files.value.at(-1)!)
}
/** Everything but the style. */
const rest = computed(() => ({ ...attrs, style: undefined }))

defineExpose({
  /** The native input. */
  input,
  /** Open the window to choose files. Only during a click or key press. */
  open,
  /** Take these files, if they fit. */
  add,
  focus,
})
</script>

<template>
  <Field
    :id="id"
    ref="field"
    :settings="settings"
    kind="button"
    :tags="hasTags"
    :style="attrs.style as string"
    :described-by="[attrs['aria-describedby'], files.length && `${id}-files`].filter(Boolean).join(' ') || undefined"
    :error="error"
    :counter="counter"
    :still="animationDisabled"
    :motion-attr="motionAttr"
    @press="focus"
    @open="onBoxClick"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.leading || picture" #leading>
      <slot name="leading">
        <img :src="picture" alt="" :class="ui.preview({ class: props.ui?.preview })" @error="onBroken(picture!)">
      </slot>
    </template>
    <template #default="{ control, inputClass, tagClass, placeholderClass }">
      <!-- What is in it, for the input that nobody sees. -->
      <span :id="`${id}-files`" class="sr-only">{{ names }}</span>
      <slot v-if="$slots.selection && files.length" name="selection" :files="files" :remove="remove" />
      <template v-else-if="hasTags">
        <MTag
          v-for="row in shownTags"
          :key="row.key"
          :size="tagSize"
          :label="row.item.name"
          :avatar="row.preview"
          :color="row.status === 'error' ? 'error' : undefined"
          :loading="row.status === 'uploading' || row.status === 'waiting'"
          :removable="canChange"
          :remove-label="props.removeLabel"
          :disabled="props.disabled"
          :class="tagClass"
          :ui="tagUi"
          :tabindex="-1"
          @mousedown.prevent
          @remove="remove(row.item)"
        >
          <span :class="ui.fileText({ class: props.ui?.fileText })"><span dir="auto" :class="ui.name({ class: props.ui?.name })"><span :class="ui.start({ class: props.ui?.start })">{{ row.start }}</span><span :class="ui.end({ class: props.ui?.end })">{{ row.end }}</span></span><bdi v-if="row.size" :class="ui.fileSize({ class: props.ui?.fileSize })">{{ row.size }}</bdi></span>
        </MTag>
        <MTag v-if="moreTags" :size="tagSize" :label="`\u200E+${moreTags}`" :disabled="props.disabled" :class="tagClass" :ui="tagUi" />
      </template>
      <span v-else aria-hidden="true" :class="[inputClass, ui.text({ class: props.ui?.text })]">
        <template v-if="rows.length === 1">
          <span dir="auto" :class="ui.name({ class: props.ui?.name })"><span :class="ui.start({ class: props.ui?.start })">{{ rows[0]!.start }}</span><span :class="ui.end({ class: props.ui?.end })">{{ rows[0]!.end }}</span></span>
          <bdi v-if="rows[0]!.size" :class="ui.size({ class: props.ui?.size })">{{ rows[0]!.size }}</bdi>
        </template>
        <span v-else-if="rows.length" dir="auto" :class="ui.names({ class: props.ui?.names })">{{ names }}</span>
        <span v-else :class="placeholderClass">{{ props.placeholder }}</span>
      </span>
      <input
        v-bind="mergeProps(rest, listeners, control)"
        ref="input"
        type="file"
        :name="props.upload ? undefined : props.name"
        :accept="props.accept"
        :multiple="props.multiple"
        :required="props.required && !files.length"
        :disabled="props.disabled"
        :readonly="undefined"
        :aria-disabled="props.readonly ? 'true' : undefined"
        :data-empty="files.length ? undefined : ''"
        :class="ui.native({ class: props.ui?.native })"
        @keydown="onKeydown"
        @paste="onPaste"
      >
    </template>
    <template v-if="isBusy || failed.length || hasClear" #buttons="{ button, buttonIcon, buttonRipple }">
      <MProgressCircle v-if="isBusy" :size="16" :value="progress" :color="props.color" :aria-labelledby="`${id}-files`" :class="ui.progress({ class: props.ui?.progress })" :ui="progressUi" />
      <button v-else-if="failed.length && canChange" type="button" :aria-label="props.retryLabel" :title="props.retryLabel" :class="button" @click="failed.forEach(row => isFile(row.item) && retry(row.item))">
        <MRipple :ui="buttonRipple" />
        <MIcon name="refresh" :class="buttonIcon" />
      </button>
      <!-- Not a stop for Tab: Delete does the same. -->
      <button v-if="hasClear" type="button" tabindex="-1" :aria-label="props.clearLabel" :class="button" @mousedown.prevent @click="clear">
        <MRipple :ui="buttonRipple" />
        <MIcon name="close" :class="buttonIcon" />
      </button>
    </template>
    <template v-if="$slots.trailing || props.browseLabel" #trailing>
      <slot name="trailing">
        <MIcon v-if="props.trailingIcon" :name="props.trailingIcon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon })" />
        <!-- For the eyes. The input is what the keys and a screen reader get. -->
        <MButton v-if="props.browseLabel" aria-hidden="true" tabindex="-1" :color="props.color" :disabled="!canChange" :class="ui.browse({ class: props.ui?.browse })" :ui="browseUi" @mousedown.prevent @click="open">
          {{ props.browseLabel }}
        </MButton>
      </slot>
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
  </Field>
</template>
