import type { ComputedRef } from 'vue'
import type { ChoiceProps } from '../components/choice/choice'
import type { ChoiceGroupContext } from './useChoiceGroup'
import { computed, getCurrentInstance, inject, nextTick, onMounted, shallowRef, watch } from 'vue'
import { onFormReset } from './formReset'

/** What `internal/Choice.vue` needs to know about one checkbox or radio button. */
export interface ChoiceState {
  checked: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  required: ComputedRef<boolean>
  invalid: ComputedRef<boolean>
  name: ComputedRef<string | undefined>
  /** Ref callback for the native input. */
  setInput: (element: unknown) => void
  onChange: () => void
}

/** The group around this choice. One with a `v-model` of its own does not belong to it. */
export function useGroupOf(key: Parameters<typeof inject<ChoiceGroupContext>>[0]): ChoiceGroupContext | undefined {
  const given = getCurrentInstance()?.vnode.props ?? {}
  const group = inject(key, undefined) as ChoiceGroupContext | undefined
  return 'modelValue' in given || 'model-value' in given
    ? undefined
    : group
}

export function useChoice(options: {
  props: ChoiceProps
  group?: ChoiceGroupContext
  checked: () => boolean
  /** Only checkboxes: neither checked nor unchecked. */
  indeterminate?: () => boolean
  change: (checked: boolean) => void
  reset: () => void
}): ChoiceState {
  const { props, group } = options
  const input = shallowRef<HTMLInputElement>()
  const checked = computed(options.checked)
  const indeterminate = computed(() => !!options.indeterminate?.())

  // The browser changes the input first and the model follows. When the parent
  // does not accept the change, the input has to go back.
  function sync(): void {
    if (!input.value)
      return
    input.value.checked = checked.value && !indeterminate.value
    input.value.indeterminate = indeterminate.value
  }
  function onChange(): void {
    options.change(input.value!.checked)
    nextTick(sync)
  }

  onMounted(() => {
    const el = input.value!
    // Different already: the visitor was faster than hydration. Of two radio
    // buttons, the one that was selected reports it.
    const touched = el.checked !== (checked.value && !indeterminate.value)
    if (!touched)
      sync()
    else if (el.type === 'checkbox' || el.checked)
      onChange()
  })
  watch([checked, indeterminate], sync, { flush: 'post' })
  if (group) {
    watch(group.revision, sync, { flush: 'post' })
  }
  else {
    onFormReset(() => input.value, () => {
      options.reset()
      nextTick(sync)
    })
  }

  return {
    checked,
    disabled: computed(() => !!props.disabled || !!group?.isDisabled((props as { value?: string }).value)),
    required: computed(() => !!props.required || !!group?.required.value),
    invalid: computed(() => !!props.invalid || !!props.error || !!group?.invalid.value),
    name: computed(() => props.name ?? group?.name.value),
    setInput(element) {
      input.value = (element as HTMLInputElement | null) ?? undefined
    },
    onChange,
  }
}
