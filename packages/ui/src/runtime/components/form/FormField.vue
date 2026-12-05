<script setup lang="ts">
import type { FormFieldProps } from './form'
import { computed, provide, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { FIELD } from '../../internal/formContext'
import { formFieldMaterial } from './form.material'
import { formFieldNormal } from './form.normal'

const _props = withDefaults(defineProps<FormFieldProps>(), {
  invalid: undefined,
  required: undefined,
  disabled: undefined,
})
defineSlots<{
  /** One control: a text field, a select, a group of checkboxes. It needs no `error` or `required` of its own. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MFormField')
const recipe = useThemeRecipe({ material: formFieldMaterial, normal: formFieldNormal })
const ui = computed(() => recipe.value())
const element = useTemplateRef<HTMLElement>('element')

/**
 * The field's first message, once it has been touched. A list is a collection in Regle: its own
 * messages are in `$self`, those of its items in `$each`. A nested object has none.
 */
const fieldError = computed(() => {
  const field = props.field
  if (!field?.$error)
    return undefined
  const errors = Array.isArray(field.$errors)
    ? field.$errors
    : (field.$errors as { $self?: unknown } | undefined)?.$self
  return Array.isArray(errors) && typeof errors[0] === 'string'
    ? errors[0]
    : undefined
})
const fieldRequired = computed(() => Object.values(props.field?.$rules ?? props.field?.$self?.$rules ?? {})
  .some(rule => rule.$active !== false && /^required/.test(rule.$type ?? '')))

provide(FIELD, {
  error: computed(() => props.error || fieldError.value),
  invalid: computed(() => props.invalid || !!props.field?.$error || undefined),
  required: computed(() => props.required ?? (fieldRequired.value || undefined)),
  disabled: computed(() => props.disabled),
})

/**
 * Leaving the field touches it, so its message shows from then on, not at the first letter.
 * Not while a panel it opened has focus: that is still choosing.
 */
function onLeave(event: FocusEvent): void {
  const root = element.value
  if (!root || !props.field?.$touch || root.contains(event.relatedTarget as Node | null))
    return
  setTimeout(() => {
    if (!root.contains(document.activeElement) && !root.querySelector('[aria-expanded="true"]'))
      props.field?.$touch?.()
  })
}
</script>

<template>
  <div ref="element" :class="ui.root({ class: [props.ui?.root, props.class] })" @focusout="onLeave">
    <slot />
  </div>
</template>
