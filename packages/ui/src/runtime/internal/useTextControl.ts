import type { ComputedRef, Ref, ShallowRef } from 'vue'
import type { Masker } from '../utils/mask'
import { computed, nextTick, onMounted, shallowRef, watch } from 'vue'
import { onFormReset } from './formReset'

type TextElement = HTMLInputElement | HTMLTextAreaElement

export interface TextControl {
  input: ShallowRef<TextElement | undefined>
  /** The text as it is shown. */
  value: ComputedRef<string>
  /** For the native element: what makes it and the model equal. */
  bind: Record<string, unknown>
  /** The browser's own complaint, in the visitor's language. */
  nativeError: Ref<string | undefined>
  clear: () => void
  /** Show the model as it is, also while someone is typing. */
  refresh: () => void
}

/**
 * Keeps a native text input and the model equal, as `v-model` on an input does, with
 * its `trim` and `lazy`. And three things it does not do: text typed before hydration
 * stays, a parent that changes or refuses the text is followed at once, and a form
 * reset arrives in the model.
 *
 * With a mask, what is shown and the model can be different texts.
 */
export function useTextControl(
  model: Ref<string | null | undefined>,
  modifiers: { trim?: true, lazy?: true },
  mask?: {
    masker: () => Masker | undefined
    /** The model has only what was filled in. */
    raw: () => boolean
    /** Corrects what was filled in when the field is left. Only with `lazy`; otherwise the model already has it. */
    correct?: (raw: string) => string
  },
  /** The text is not the value, so a form reset is not about it. */
  isSearch = false,
): TextControl {
  const input = shallowRef<TextElement>()
  const value = computed(() => {
    const text = String(model.value ?? '')
    const masker = mask?.masker()
    if (!masker)
      return text
    return (mask!.raw()
      ? masker.readRaw(text)
      : masker.read(text)).text
  })
  const nativeError = shallowRef<string>()
  const initial = model.value
  /** An input method is putting a character together. The text is not finished. */
  let composing = false
  /** What is in the element, as far as we know. A mask compares with it. */
  let shown = ''

  function sync(force = false): void {
    const el = input.value
    if (!el || composing)
      return
    const hasFocus = document.activeElement === el
    const masker = mask?.masker()
    // `1.50` on the way to `1.505` is the same as the model's 1.5.
    if (!force && hasFocus && masker && mask!.raw() && masker.read(el.value).raw === masker.readRaw(String(model.value ?? '')).raw)
      return
    shown = value.value
    if (el.value === value.value)
      return
    // The space someone just typed may be the one before the next word.
    if (modifiers.trim && hasFocus && el.value.trim() === value.value)
      return
    const { selectionStart } = el
    const wasAtEnd = selectionStart === el.value.length
    el.value = value.value
    if (hasFocus && selectionStart !== null && !wasAtEnd)
      el.setSelectionRange(selectionStart, selectionStart)
  }
  /** Once it has complained, the message follows what is typed. */
  function recheck(): void {
    if (nativeError.value !== undefined)
      nativeError.value = input.value?.validity.valid ? undefined : input.value?.validationMessage
  }
  /** Put what is in the element into the pattern. */
  function remask(masker: Masker, deleting = false): void {
    const el = input.value!
    const { text, caret } = masker.edit(shown, el.value, el.selectionStart, deleting)
    shown = text
    // Every write costs the browser its undo history.
    if (el.value === text)
      return
    const canPlace = el.selectionStart !== null && document.activeElement === el
    el.value = text
    if (canPlace)
      el.setSelectionRange(caret, caret)
  }
  /** Take the text from the element into the model. */
  function take(isLeaving = false): void {
    const masker = mask?.masker()
    const text = input.value!.value
    const raw = masker && mask!.raw()
      ? masker.read(text).raw
      : undefined
    model.value = raw !== undefined
      ? isLeaving && mask!.correct
        ? mask!.correct(raw)
        : raw
      : modifiers.trim
        ? text.trim()
        : text
    nextTick(() => sync())
  }

  onMounted(() => {
    const el = input.value
    // A select shares the code and has a button.
    if (!el)
      return
    // Different from what the server sent: the visitor was faster than hydration.
    if (el.value !== el.defaultValue && el.value !== value.value) {
      const masker = mask?.masker()
      if (masker)
        remask(masker)
      take()
    }
    else {
      sync()
    }
  })
  watch(value, () => {
    sync()
    recheck()
  }, { flush: 'post' })
  onFormReset(() => input.value, () => {
    if (isSearch)
      return
    model.value = initial
    nativeError.value = undefined
    nextTick(() => sync(true))
  })

  function onInput(event?: Event): void {
    if (composing)
      return
    const masker = mask?.masker()
    if (masker)
      remask(masker, !!(event as InputEvent | undefined)?.inputType?.startsWith('delete'))
    if (!modifiers.lazy)
      take()
    recheck()
  }

  return {
    input,
    value,
    nativeError,
    clear() {
      input.value!.value = shown = ''
      take()
      recheck()
      input.value!.focus()
    },
    refresh: () => nextTick(() => sync(true)),
    bind: {
      // Only in the server's markup. Vue writes `value` while hydrating, which would undo what was typed before.
      ...(typeof window === 'undefined'
        ? { value: value.value }
        : {}),
      onInput,
      onChange() {
        if (modifiers.lazy)
          take(true)
        if (modifiers.trim)
          input.value!.value = input.value!.value.trim()
      },
      // Browsers do not always send `change` for a text that a script has touched, as a mask does.
      onBlur() {
        if (modifiers.lazy && mask?.masker())
          take(true)
      },
      onCompositionstart() {
        composing = true
      },
      onCompositionend() {
        composing = false
        onInput()
      },
      // The message goes where ours are, instead of in the browser's bubble. The browser then leaves focus to us.
      onInvalid(event: Event) {
        const el = input.value!
        event.preventDefault()
        nativeError.value = el.validationMessage
        const first = el.form?.querySelector(':is(input, select, textarea):invalid')
        if (!first || first === el)
          el.focus()
      },
    },
  }
}
