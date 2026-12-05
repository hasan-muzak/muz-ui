<script setup lang="ts">
import type { FormProps } from './form'
import { computed, nextTick, provide, shallowRef, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { FORM } from '../../internal/formContext'
import { formMaterial } from './form.material'
import { formNormal } from './form.normal'

const _props = defineProps<FormProps>()
defineSlots<{
  /** The fields and buttons. Receives `pending`, while the submit handler runs. */
  default?: (props: { pending: boolean }) => unknown
}>()

const props = useDefaults(_props, 'MForm')
const recipe = useThemeRecipe({ material: formMaterial, normal: formNormal })
const ui = computed(() => recipe.value())
const element = useTemplateRef<HTMLFormElement>('element')

const pending = shallowRef(false)
provide(FORM, {
  pending,
  disabled: computed(() => !!props.disabled),
})

const FOCUSABLE = 'input:not([type=hidden]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** The first control that says it is invalid. A group says so on itself, and its first choice takes focus. */
function focusFirstInvalid(): void {
  const invalid = element.value?.querySelector<HTMLElement>('[aria-invalid="true"]')
  const target = invalid?.matches(FOCUSABLE)
    ? invalid
    : invalid?.querySelector<HTMLElement>(FOCUSABLE)
  target?.focus()
}

async function onSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault()
  if (pending.value || props.disabled)
    return
  let data: unknown
  if (props.regle) {
    const result = await props.regle.$validate()
    if (!result.valid) {
      await nextTick()
      focusFirstInvalid()
      props.onInvalid?.(result)
      return
    }
    data = result.data
  }
  else {
    data = new FormData(element.value!)
  }
  pending.value = true
  try {
    await props.onSubmit?.(data, event)
  }
  finally {
    pending.value = false
  }
}

/**
 * The fields put back what they had at first, after the browser has reset the inputs. Regle
 * goes after them, so what they write does not count as touched.
 */
function onReset(event: Event): void {
  setTimeout(() => {
    if (!event.defaultPrevented)
      props.regle?.$reset?.({ toInitialState: true })
  })
}

defineExpose({
  /** Sends the form as its submit button would, validation included. */
  submit: () => element.value?.requestSubmit(),
  /** Puts back the first values. */
  reset: () => element.value?.reset(),
})
</script>

<template>
  <!-- With Regle the browser does not validate: its messages would come before ours. -->
  <form
    ref="element"
    :novalidate="props.regle ? true : undefined"
    :aria-busy="pending ? 'true' : undefined"
    :aria-disabled="props.disabled ? 'true' : undefined"
    :data-pending="pending ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @submit="onSubmit"
    @reset="onReset"
  >
    <slot :pending="pending" />
  </form>
</template>
