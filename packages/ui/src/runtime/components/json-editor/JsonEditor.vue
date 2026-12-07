<script setup lang="ts">
import type { EditorView } from '@codemirror/view'
import type { ButtonSlots } from '../button/button'
import type { CopyButtonSlots } from '../copy-button/copy-button'
import type { EditorOptions } from './editor'
import type { JsonEditorError, JsonEditorProps } from './json-editor'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useAttrs, useId, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { onFormReset } from '../../internal/formReset'
import { toLength } from '../../utils/length'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MCopyButton from '../copy-button/CopyButton.vue'
import MIcon from '../icon/Icon.vue'
import { createEditor, firstSyntaxError } from './editor'
import { formatJson, parseJson } from './json'
import { jsonEditorMaterial } from './json-editor.material'
import { jsonEditorNormal } from './json-editor.normal'

// `aria-label` goes to the editable element, the rest to the root.
defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<JsonEditorProps>(), {
  indent: 2,
  lineNumbers: true,
  folding: true,
  toolbar: true,
  minHeight: 160,
  maxHeight: 480,
  size: 'md',
  color: 'primary',
  formatLabel: 'Format',
  minifyLabel: 'Minify',
  invalid: undefined,
  required: undefined,
  disabled: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The text changed and parses: its value. */
  change: [value: unknown]
  /** Where the text stops parsing, or `undefined` once it parses (or is empty) again. */
  parseError: [error: JsonEditorError | undefined]
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces `description`. */
  description?: () => unknown
  /** More actions in the toolbar, after Format, Minify and Copy. */
  actions?: () => unknown
}>()
/**
 * The JSON as text, as it is typed: also while it does not parse, and with its own layout.
 * The value comes with `@change`.
 */
const model = defineModel<string | null>({ default: '' })

const props = useDefaults(_props, 'MJsonEditor')
const attrs = useAttrs()
const { motionAttr } = useMotionSetting(props)
const id = useId()

const recipe = useThemeRecipe({ material: jsonEditorMaterial, normal: jsonEditorNormal })
const ui = computed(() => recipe.value({ size: props.size }))

const text = ref(model.value ?? '')
const view = shallowRef<EditorView>()
const host = ref<HTMLElement>()
let editor: ReturnType<typeof createEditor> | undefined
const line = ref(1)
const column = ref(1)

const parsed = computed(() => parseJson(text.value, view.value
  ? () => firstSyntaxError(view.value!.state)
  : undefined))
const parseError = computed(() => parsed.value.ok === false
  ? parsed.value.error
  : undefined)
const error = computed(() => parseError.value?.message ?? props.error)
const isInvalid = computed(() => !!error.value || !!props.invalid)
const hasLabel = computed(() => !!props.label)
const editable = computed(() => !props.readonly && !props.disabled)

watch(parseError, (next, previous) => {
  if (next?.message !== previous?.message || next?.offset !== previous?.offset)
    emit('parseError', next)
})

const describedBy = computed(() => error.value
  ? `${id}-error`
  : props.description
    ? `${id}-description`
    : undefined)

const options = computed<EditorOptions>(() => ({
  indent: props.indent,
  lineNumbers: props.lineNumbers,
  folding: props.folding,
  wrap: !!props.wrap,
  readonly: !!props.readonly,
  disabled: !!props.disabled,
  placeholder: props.placeholder,
  attributes: Object.fromEntries(Object.entries({
    'aria-labelledby': hasLabel.value
      ? `${id}-label`
      : undefined,
    'aria-label': hasLabel.value ? undefined : attrs['aria-label'] as string | undefined,
    'aria-describedby': describedBy.value,
    'aria-invalid': isInvalid.value ? 'true' : undefined,
    'aria-required': props.required ? 'true' : undefined,
    'aria-readonly': props.readonly ? 'true' : undefined,
    'aria-disabled': props.disabled ? 'true' : undefined,
  }).filter((entry): entry is [string, string] => entry[1] !== undefined)),
}))

/** What goes on the root: every attribute but the name, which is the editable element's. */
const rootAttrs = computed(() => ({ ...attrs, 'aria-label': undefined }))

/** The text was changed in the editor. */
function onText(next: string): void {
  text.value = next
  model.value = next
  const result = parseJson(next)
  if (result.ok === true)
    emit('change', result.value)
}

/** Put new text in, as an edit that Undo takes back. */
function replace(next: string): void {
  if (next === text.value)
    return
  if (view.value) {
    view.value.dispatch({
      changes: { from: 0, to: view.value.state.doc.length, insert: next },
      userEvent: 'input.format',
      scrollIntoView: true,
    })
  }
  else {
    onText(next)
  }
}

/** Lay the text out with `indent`. False when it does not parse. */
function format(): boolean {
  if (!editable.value)
    return false
  const next = formatJson(text.value, props.indent)
  if (next === undefined)
    return false
  replace(next)
  return true
}

/** Put the text on one line. False when it does not parse. */
function minify(): boolean {
  if (!editable.value)
    return false
  const next = formatJson(text.value, 0)
  if (next === undefined)
    return false
  replace(next)
  return true
}

/** Focus left the editor and its toolbar. */
function onLeave(event: FocusEvent): void {
  const frame = event.currentTarget as HTMLElement
  if (props.formatOnBlur && !frame.contains(event.relatedTarget as Node | null))
    format()
}

function focus(): void {
  view.value?.focus()
}

watch(model, (next) => {
  const value = next ?? ''
  if (value === text.value)
    return
  text.value = value
  editor?.setText(value)
})

watch(options, next => editor?.configure(next))

onMounted(() => {
  editor = createEditor(host.value!, text.value, options.value, {
    onText,
    onPosition: (nextLine, nextColumn) => {
      line.value = nextLine
      column.value = nextColumn
    },
    onFormat: () => {
      format()
    },
    error: (state) => {
      const result = parseJson(state.doc.toString(), () => firstSyntaxError(state))
      return result.ok === false
        ? result.error
        : undefined
    },
  })
  view.value = editor.view
})

onBeforeUnmount(() => {
  editor?.view.destroy()
  editor = undefined
  view.value = undefined
})

// A form's Reset puts back the text it started with.
const initial = text.value
onFormReset(() => host.value, () => replace(initial))

const frameStyle = computed(() => ({
  '--mz-editor-height': toLength(props.height),
  '--mz-editor-min': props.height === undefined
    ? toLength(props.minHeight)
    : undefined,
  '--mz-editor-max': props.height === undefined
    ? toLength(props.maxHeight)
    : undefined,
}))

/** The toolbar's buttons: `format` is the Format button's root, `formatLabel` its text. */
const formatUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'format'))
const minifyUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'minify'))
const copyUi = computed(() => forwardUi<CopyButtonSlots>(props.ui, 'copy'))

defineExpose({
  /** Lay the text out with `indent`. False when it does not parse. */
  format,
  /** Put the text on one line. False when it does not parse. */
  minify,
  focus,
  /** The CodeMirror view, once it runs in the browser. */
  view,
  /** The value, when the text parses. */
  value: computed(() => parsed.value.ok === true
    ? parsed.value.value
    : undefined),
  /** Where the text stops parsing. */
  parseError,
})
</script>

<template>
  <div
    v-bind="rootAttrs"
    :class="ui.root({ class: [TONE_CLASS[isInvalid ? 'error' : props.color], props.ui?.root, props.class] })"
    :data-invalid="isInvalid ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :data-readonly="props.readonly ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <label v-if="hasLabel || $slots.label" :id="`${id}-label`" :class="ui.label({ class: props.ui?.label })" @click="focus">
      <slot name="label">{{ props.label }}</slot><span v-if="props.required" aria-hidden="true" :class="ui.required({ class: props.ui?.required })"> *</span>
    </label>

    <div :class="ui.frame({ class: [props.radius && RADIUS_CLASS[props.radius], props.ui?.frame] })" :style="frameStyle" @focusout="onLeave">
      <div v-if="props.toolbar" :class="ui.toolbar({ class: props.ui?.toolbar })">
        <div :class="ui.actions({ class: props.ui?.actions })">
          <MButton
            v-if="editable"
            variant="text"
            size="xs"
            icon="format_align_left"
            :disabled="parsed.ok !== true"
            :disable-animation="props.disableAnimation"
            :ui="formatUi"
            aria-keyshortcuts="Shift+Alt+F"
            @click="format"
          >
            {{ props.formatLabel }}
          </MButton>
          <MButton
            v-if="editable"
            variant="text"
            size="xs"
            icon="compress"
            :disabled="parsed.ok !== true"
            :disable-animation="props.disableAnimation"
            :ui="minifyUi"
            @click="minify"
          >
            {{ props.minifyLabel }}
          </MButton>
          <MCopyButton
            :value="() => text"
            label="Copy JSON"
            size="xs"
            :disabled="!text"
            :disable-animation="props.disableAnimation"
            :ui="copyUi"
          />
          <slot name="actions" />
        </div>
        <span :class="ui.position({ class: props.ui?.position })" aria-hidden="true">Ln {{ line }}, Col {{ column }}</span>
      </div>

      <!-- The server sends the text as it is; the editor replaces it in the browser, at the same size. -->
      <pre v-if="!view" :class="[ui.editor({ class: props.ui?.editor }), ui.fallback({ class: props.ui?.fallback })]">{{ text }}</pre>
      <div ref="host" :class="ui.editor({ class: props.ui?.editor })" :data-pending="view ? undefined : ''" />
    </div>

    <div v-if="error || props.description || $slots.description" :class="ui.support({ class: props.ui?.support })">
      <div v-if="error" :id="`${id}-error`" :class="ui.error({ class: props.ui?.error })">
        <MIcon name="error" :class="ui.errorIcon({ class: props.ui?.errorIcon })" />
        <span :class="ui.errorText({ class: props.ui?.errorText })">
          {{ error }}<span v-if="parseError" :class="ui.errorPlace({ class: props.ui?.errorPlace })"> · line {{ parseError.line }}, column {{ parseError.column }}</span>
        </span>
      </div>
      <div v-else :id="`${id}-description`" :class="ui.description({ class: props.ui?.description })">
        <slot name="description">
          {{ props.description }}
        </slot>
      </div>
    </div>

    <input v-if="props.name" type="hidden" :name="props.name" :value="text" :disabled="props.disabled">
  </div>
</template>
