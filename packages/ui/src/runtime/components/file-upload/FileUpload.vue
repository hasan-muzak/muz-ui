<script setup lang="ts" generic="T extends UploadItem | UploadItem[] | null">
import type { ButtonSlots } from '../button/button'
import type { FileIconSlots } from '../file-icon/file-icon'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { ProgressCircleSlots } from '../progress-circle/progress-circle'
import type { FileUploadProps, RejectedFile, UploadItem, UploadStatus } from './file-upload'
import { computed, mergeProps, nextTick, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useFiles } from '../../internal/useFiles'
import { formatBytes } from '../../utils/file'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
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
/** The picker's button is a step smaller than the field it sits in. */
const BROWSE_SIZE = {
  xs: 'xs',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
} as const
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
// The parts of the components inside. Where this one's part of the same name is their class, their root is that part.
const buttonUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'button'),
  root: undefined,
}))
const progressUi = computed(() => ({
  ...forwardUi<ProgressBarSlots>(props.ui, 'progress'),
  root: undefined,
}))
const circleUi = computed(() => ({
  ...forwardUi<ProgressCircleSlots>(props.ui, 'circle'),
  root: undefined,
}))
const fileIconUi = computed(() => forwardUi<FileIconSlots>(props.ui, 'fileIcon'))
const retryUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'retry'))
const removeButtonUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'removeButton'))

const input = useTemplateRef<HTMLInputElement>('input')
const zone = useTemplateRef<HTMLElement>('zone')
const list = useTemplateRef<HTMLElement>('list')

const { canChange, files, isFile, key, add, take, complaints, stateOf, retry, previewOf, onBroken, message, isInvalid, isDragging, listeners, onPaste } = useFiles(props, {
  model,
  input,
  zone: () => zone.value,
  onReject: refused => emit('reject', refused),
  onUploading: uploading => emit('uploading', uploading),
})

function remove(item: UploadItem): void {
  if (!canChange.value)
    return
  const index = files.value.indexOf(item)
  const hadFocus = list.value?.contains(document.activeElement)
  take(item)
  // Otherwise focus goes back to the top of the page.
  if (hadFocus) {
    nextTick(() => {
      const buttons = list.value?.querySelectorAll<HTMLElement>('[data-mz-remove]')
      const target = buttons?.[Math.min(index, buttons.length - 1)] ?? input.value
      target?.focus()
    })
  }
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
        <slot name="label">{{ props.label }}</slot><span v-if="props.required" aria-hidden="true" :class="ui.required({ class: props.ui?.required })"> *</span>
      </label>

      <div
        v-if="!props.readonly || $slots.default"
        ref="zone"
        :class="ui.zone({ class: [props.radius && RADIUS_CLASS[props.radius], props.ui?.zone] })"
        :data-dragging="isDragging ? '' : undefined"
        :data-disabled="canChange ? undefined : ''"
      >
        <!-- An empty title, or the browser shows "No file chosen" next to the pointer. -->
        <input
          v-bind="mergeProps({ ...attrs, style: undefined }, listeners)"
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
          :class="ui.input({ class: props.ui?.input })"
        >
        <template v-if="$slots.default">
          <span :id="`${id}-browse`" class="sr-only">{{ props.browseLabel }}</span>
          <slot :files="files" :dragging="isDragging" :preview="previewOf(files[0])" :status="rows[0]?.status ?? 'idle'" :progress="rows[0]?.progress" />
        </template>
        <template v-else>
          <MIcon v-if="props.icon && props.variant !== 'button'" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
          <span v-if="props.variant !== 'button'" aria-hidden="true" :class="ui.text({ class: [!props.hint && 'pointer-coarse:hidden', props.ui?.text] })">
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
            :size="BROWSE_SIZE[props.size ?? 'md']"
            :icon="props.variant === 'button' && props.icon ? props.icon : undefined"
            :disabled="props.disabled"
            :class="ui.button({ class: props.ui?.button })"
            :ui="buttonUi"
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
              <img v-if="row.preview" :src="row.preview" alt="" :class="ui.preview({ class: props.ui?.preview })" @error="onBroken(row.preview)">
              <MFileIcon v-else :name="row.item.name" :size="props.size" :ui="fileIconUi" />
            </span>
            <div :class="ui.details({ class: props.ui?.details })">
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
                <MIcon v-if="row.status === 'done'" name="check_circle" :class="ui.doneIcon({ class: props.ui?.doneIcon })" /><bdi v-if="row.size" :class="ui.size({ class: props.ui?.size })">{{ row.size }}</bdi>
                <template v-if="row.note">
                  <span v-if="row.size" aria-hidden="true">·</span>
                  <bdi :class="row.status === 'waiting' ? ui.note({ class: props.ui?.note }) : ui.size({ class: props.ui?.size })">{{ row.note }}</bdi>
                </template>
                <template v-if="row.status === 'uploading' && props.progress === 'bar'">
                  <MProgressBar :value="row.progress === undefined ? undefined : row.progress * 100" :color="props.color" :aria-labelledby="`${id}-${row.key}`" :class="ui.progress({ class: props.ui?.progress })" :ui="progressUi" />
                  <bdi v-if="row.percent" aria-hidden="true" :class="ui.size({ class: ['min-w-[4ch] text-end', props.ui?.size] })">{{ row.percent }}</bdi>
                </template>
              </div>
            </div>
            <div v-if="canChange" :class="ui.actions({ class: props.ui?.actions })">
              <MButton v-if="row.status === 'error'" size="xs" variant="text" :aria-describedby="`${id}-${row.key}`" :ui="retryUi" @click="retry(row.item as File)">
                {{ props.retryLabel }}
              </MButton>
              <span :class="ui.remove({ class: props.ui?.remove })">
                <MProgressCircle
                  v-if="props.progress === 'circle' && (row.status === 'uploading' || row.status === 'waiting')"
                  :size="28"
                  :value="row.status === 'waiting' ? 0 : row.progress === undefined ? undefined : row.progress * 100"
                  :color="props.color"
                  :aria-labelledby="`${id}-${row.key}`"
                  :class="ui.circle({ class: props.ui?.circle })"
                  :ui="circleUi"
                />
                <MButton data-mz-remove size="xs" variant="text" color="secondary" icon="close" :aria-label="`${props.removeLabel} ${row.item.name}`" :ui="removeButtonUi" @click="remove(row.item)" />
              </span>
            </div>
          </slot>
        </li>
      </ul>
    </MProvider>
  </div>
</template>
