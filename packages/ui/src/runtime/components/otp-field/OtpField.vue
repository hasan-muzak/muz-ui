<script setup lang="ts">
import type { SpinnerSlots } from '../../internal/spinner'
import type { Masker } from '../../utils/mask'
import type { OtpFieldProps } from './otp-field'
import { useEventListener } from '@vueuse/core'
import { computed, mergeProps, nextTick, onMounted, shallowRef, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { useTextControl } from '../../internal/useTextControl'
import { toLatinDigits } from '../../utils/number'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import { otpFieldMaterial } from './otp-field.material'
import { otpFieldNormal } from './otp-field.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<OtpFieldProps>(), {
  length: 6,
  characters: 'digits',
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The last character was filled in. Receives the code. */
  complete: [code: string]
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the line between two groups. */
  separator?: (props: { index: number }) => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
}>()
/** The characters, without anything between them. */
const model = defineModel<string | null>()

const props = useDefaults(_props, 'MOtpField')
/** The spinner's parts; its root is this one's `spinner`, given as its class. */
const spinnerUi = computed(() => ({
  ...forwardUi<SpinnerSlots>(props.ui, 'spinner'),
  root: undefined,
}))
const attrs = useAttrs()
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: otpFieldMaterial, normal: otpFieldNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  surface: !!props.surface,
  joined: !!props.joined,
  size: props.size,
}))

const length = computed(() => Math.max(1, Math.floor(props.length ?? 6)))
const cannotChange = computed(() => !!(props.readonly || props.loading))

/* ── The text ── */

const CHARACTERS = {
  digits: /^\d$/,
  letters: /^\p{L}$/u,
  alphanumeric: /^[\p{L}\d]$/u,
}
/** Only what can be in the code. `123-456` from a message is `123456`. */
function clean(text: string): string {
  const { characters = 'digits' } = props
  return [
    ...toLatinDigits(text),
  ].map(char => props.uppercase
    ? char.toUpperCase()
    : char).filter((char) => {
    if (typeof characters === 'string')
      return CHARACTERS[characters].test(char)
    // One with the `g` flag would remember where it was.
    characters.lastIndex = 0
    return characters.test(char)
  }).join('')
}
const masker: Masker = {
  isNumeric: false,
  read(text) {
    const raw = clean(text).slice(0, length.value)
    return { raw, text: raw, caret: raw.length }
  },
  readRaw: raw => masker.read(raw),
  edit(_, after, caret) {
    const at = caret ?? after.length
    return {
      ...masker.read(after),
      caret: Math.min(length.value, clean(after.slice(0, at)).length),
    }
  },
}
const { input, value, bind, nativeError, clear } = useTextControl(model, {}, {
  masker: () => masker,
  raw: () => false,
})
const message = computed(() => props.error || nativeError.value)
const isInvalid = computed(() => !!props.invalid || !!message.value)

/* ── Where someone is ── */

/** First box that is chosen, and the one after the last. Nothing without focus. */
const range = shallowRef<[number, number]>()

/** Choose one box. A character in it is selected, so that typing replaces it. */
function go(index: number): void {
  const el = input.value
  if (!el)
    return
  const at = Math.max(0, Math.min(index, el.value.length, length.value - 1))
  el.setSelectionRange(at, Math.min(at + 1, el.value.length))
  follow()
}
let composing = false
function follow(): void {
  const el = input.value
  if (!el || document.activeElement !== el) {
    range.value = undefined
    return
  }
  const start = el.selectionStart ?? el.value.length
  const end = el.selectionEnd ?? start
  if (start === end && !composing && (start < el.value.length || start >= length.value)) {
    go(start)
    return
  }
  range.value = [
    start,
    Math.max(end, start + 1),
  ]
}
onMounted(() => {
  useEventListener(document, 'selectionchange', follow)
  follow()
})

let arrival: ReturnType<typeof setTimeout> | undefined
function onFocus(): void {
  follow()
  // The browser selects everything when someone comes with Tab, after this event.
  arrival = setTimeout(() => {
    if (document.activeElement === input.value)
      go(input.value!.value.length)
  })
}

const cells = useTemplateRef<HTMLElement>('cells')
function onMousedown(event: MouseEvent): void {
  if (event.button !== 0 || props.disabled)
    return
  // The invisible text is not where the boxes are.
  event.preventDefault()
  const boxes = [
    ...cells.value!.querySelectorAll('[data-mz-cell]'),
  ]
  const index = boxes.findIndex(box => event.clientX <= box.getBoundingClientRect().right)
  input.value!.focus()
  clearTimeout(arrival)
  go(index < 0
    ? boxes.length
    : index)
}
function onKeydown(event: KeyboardEvent): void {
  clearTimeout(arrival)
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.isComposing)
    return
  const at = input.value!.selectionStart ?? 0
  const to = {
    ArrowLeft: at - 1,
    ArrowRight: at + 1,
    ArrowUp: 0,
    ArrowDown: length.value,
    Home: 0,
    End: length.value,
  }[event.key]
  if (to === undefined)
    return
  event.preventDefault()
  go(to)
}

/* ── Changes ── */

let before = ''
function onBeforeinput(): void {
  before = input.value!.value
}
function onInput(event: Event): void {
  (bind.onInput as (event: Event) => void)(event)
  const el = input.value!
  // The next Backspace takes the one before, and not the one that has moved here.
  if ((event as InputEvent).inputType === 'deleteContentBackward' && el.selectionStart! > 0 && el.selectionStart! < el.value.length)
    go(el.selectionStart! - 1)
  else
    follow()
  if (el.value.length === length.value && el.value !== before)
    emit('complete', el.value)
}
function onPaste(event: ClipboardEvent): void {
  const code = clean(event.clipboardData?.getData('text') ?? '')
  // A whole code replaces what is there, wherever the cursor is.
  if (code.length < length.value || cannotChange.value)
    return
  event.preventDefault()
  onBeforeinput()
  const el = input.value!
  el.value = code
  el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' }))
}
const handlers = computed(() => ({
  ...bind,
  onInput,
  onBeforeinput,
  onPaste,
  onKeydown,
  onMousedown,
  onFocus,
  onBlur: () => {
    range.value = undefined
  },
  onCompositionstart: () => {
    composing = true
    ;(bind.onCompositionstart as () => void)()
  },
  onCompositionend: (event: Event) => {
    composing = false
    ;(bind.onCompositionend as (event: Event) => void)(event)
    nextTick(follow)
  },
}))

/* ── The boxes ── */

const groups = computed(() => {
  const size = props.groupSize && props.groupSize > 0
    ? Math.floor(props.groupSize)
    : length.value
  return Array.from({
    length: Math.ceil(length.value / size),
  }, (_, group) =>
    Array.from({
      length: Math.min(size, length.value - group * size),
    }, (_, index) => {
      const at = group * size + index
      const char = value.value[at]
      const isActive = !!range.value && at >= range.value[0] && at < range.value[1] && !props.disabled
      return {
        at,
        char: char && props.masked
          ? '•'
          : char,
        isActive,
        hasCaret: isActive && !char && !cannotChange.value,
      }
    }))
})
/** Where it ends in the form's own words, for a code that is not complete. */
const native = computed(() => ({
  'id': id.value,
  'type': props.masked
    ? 'password'
    : 'text',
  'inputmode': props.characters === 'digits'
    ? 'numeric' as const
    : 'text' as const,
  'autocomplete': 'one-time-code',
  'autocapitalize': props.uppercase
    ? 'characters'
    : 'none',
  'autocorrect': 'off',
  'spellcheck': false,
  'pattern': `.{${length.value}}`,
  'name': props.name,
  'required': props.required,
  'disabled': props.disabled,
  'readonly': cannotChange.value,
  'aria-invalid': isInvalid.value
    ? 'true' as const
    : undefined,
  'aria-busy': props.loading
    ? 'true' as const
    : undefined,
  'aria-describedby': [attrs['aria-describedby'], `${id.value}-support`].filter(Boolean).join(' '),
}))

defineExpose({
  /** The native input. */
  input,
  focus: () => input.value?.focus(),
  /** Empty it, and put the cursor in the first box. */
  clear() {
    clear()
    clearTimeout(arrival)
    go(0)
  },
})
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[isInvalid ? 'error' : props.color ?? 'primary'], props.ui?.root, props.class] })"
    :style="attrs.style as string"
    :data-invalid="isInvalid ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <label v-if="$slots.label || props.label" :for="id" :class="ui.label({ class: props.ui?.label })">
      <slot name="label">{{ props.label }}</slot><span v-if="props.required" aria-hidden="true" :class="ui.required({ class: props.ui?.required })"> *</span>
    </label>

    <div :class="ui.row({ class: props.ui?.row })">
      <div ref="cells" :class="ui.cells({ class: props.ui?.cells })">
        <template v-for="(group, index) in groups" :key="index">
          <span v-if="index" aria-hidden="true" :class="ui.separator({ class: props.ui?.separator })"><slot name="separator" :index="index - 1" /></span>
          <div aria-hidden="true" :class="ui.group({ class: props.ui?.group })">
            <div
              v-for="cell in group"
              :key="cell.at"
              data-mz-cell
              :class="ui.cell({ class: [props.radius && props.variant !== 'underlined' && !props.joined && RADIUS_CLASS[props.radius], props.ui?.cell] })"
              :data-active="cell.isActive ? '' : undefined"
              :data-disabled="props.disabled ? '' : undefined"
            >
              <template v-if="cell.char">
                {{ cell.char }}
              </template>
              <span v-else-if="cell.hasCaret" :class="ui.caret({ class: props.ui?.caret })" />
              <span v-else-if="props.placeholder" :class="ui.placeholder({ class: props.ui?.placeholder })">{{ props.placeholder }}</span>
            </div>
          </div>
        </template>
        <input ref="input" v-bind="mergeProps({ ...attrs, style: undefined }, handlers, native)" :class="ui.input({ class: props.ui?.input })">
      </div>
      <span v-if="props.loading" :class="ui.busy({ class: props.ui?.busy })"><Spinner :still="animationDisabled" :class="ui.spinner({ class: props.ui?.spinner })" :ui="spinnerUi" /></span>
    </div>

    <div :id="`${id}-support`" :class="ui.support({ class: props.ui?.support })">
      <div v-if="message" :class="ui.error({ class: props.ui?.error })">
        <MIcon name="error" :class="ui.errorIcon({ class: props.ui?.errorIcon })" />
        <span :class="ui.errorText({ class: props.ui?.errorText })">{{ message }}</span>
      </div>
      <div v-else-if="$slots.description || props.description" :class="ui.description({ class: props.ui?.description })">
        <slot name="description">
          {{ props.description }}
        </slot>
      </div>
    </div>
  </div>
</template>
