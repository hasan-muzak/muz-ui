import type { ComputedRef, Ref, ShallowRef } from 'vue'
import { computed, nextTick, onMounted, shallowRef, watch } from 'vue'
import { onFormReset } from './formReset'

type TextElement = HTMLInputElement | HTMLTextAreaElement

export interface TextControl {
  input: ShallowRef<TextElement | undefined>
  /** The text, also when the model is empty in another way. */
  value: ComputedRef<string>
  /** For the native element: what makes it and the model equal. */
  bind: Record<string, unknown>
  /** The browser's own complaint, in the visitor's language. */
  nativeError: Ref<string | undefined>
  clear: () => void
}

/**
 * Keeps a native text input and the model equal, as `v-model` on an input does, with
 * its `trim` and `lazy`. And three things it does not do: text typed before hydration
 * stays, a parent that changes or refuses the text is followed at once, and a form
 * reset arrives in the model.
 */
export function useTextControl(model: Ref<string | null | undefined>, modifiers: { trim?: true, lazy?: true }): TextControl {
  const input = shallowRef<TextElement>()
  const value = computed(() => String(model.value ?? ''))
  const nativeError = shallowRef<string>()
  const initial = model.value
  /** An input method is putting a character together. The text is not finished. */
  let composing = false

  function sync(): void {
    const el = input.value
    if (!el || composing || el.value === value.value)
      return
    const hasFocus = document.activeElement === el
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
  function set(text: string): void {
    model.value = modifiers.trim
      ? text.trim()
      : text
    nextTick(sync)
  }

  onMounted(() => {
    const el = input.value!
    // Different from what the server sent: the visitor was faster than hydration.
    if (el.value !== el.defaultValue && el.value !== value.value)
      set(el.value)
    else
      sync()
  })
  watch(value, () => {
    sync()
    recheck()
  }, { flush: 'post' })
  onFormReset(() => input.value, () => {
    model.value = initial
    nativeError.value = undefined
    nextTick(sync)
  })

  function onInput(): void {
    if (composing)
      return
    if (!modifiers.lazy)
      set(input.value!.value)
    recheck()
  }

  return {
    input,
    value,
    nativeError,
    clear() {
      input.value!.value = ''
      set('')
      recheck()
      input.value!.focus()
    },
    bind: {
      // Only in the server's markup. Vue writes `value` while hydrating, which would undo what was typed before.
      ...(typeof window === 'undefined'
        ? { value: value.value }
        : {}),
      onInput,
      onChange() {
        if (modifiers.lazy)
          set(input.value!.value)
        if (modifiers.trim)
          input.value!.value = input.value!.value.trim()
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
