import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { ComponentDefaults } from '../config'

/**
 * What an `MField` tells the control inside it. Values that are `undefined` say nothing,
 * so the control's own default stays.
 */
export interface FieldContext {
  error: ComputedRef<string | undefined>
  invalid: ComputedRef<boolean | undefined>
  required: ComputedRef<boolean | undefined>
  disabled: ComputedRef<boolean | undefined>
}

/** What an `MForm` tells the controls and submit buttons in it. */
export interface FormContext {
  /** The submit handler is running. */
  pending: Ref<boolean>
  disabled: ComputedRef<boolean>
}

export const FIELD: InjectionKey<FieldContext | null> = Symbol('muz-field')
export const FORM: InjectionKey<FormContext | null> = Symbol('muz-form')

/**
 * The components that take their validation state from an `MField`. The first of them
 * inside a field takes it; the parts it is made of (the checkboxes of a group) do not.
 */
export const CONTROLS: ReadonlySet<keyof ComponentDefaults> = new Set<keyof ComponentDefaults>([
  'MAutocomplete',
  'MCheckbox',
  'MCheckboxGroup',
  'MChipGroup',
  'MCombobox',
  'MDateField',
  'MDateRangeField',
  'MFileField',
  'MFileUpload',
  'MJsonEditor',
  'MNumberField',
  'MOtpField',
  'MRadioGroup',
  'MSelect',
  'MSlider',
  'MSwitch',
  'MTextarea',
  'MTextField',
  'MTimeField',
  'MTimeRangeField',
])

/** The props a field hands down, and how a form adds to them. */
export function fromContext(
  key: string,
  name: keyof ComponentDefaults,
  field: FieldContext | null,
  form: FormContext | null,
  own: (key: string) => unknown,
): unknown {
  if (field) {
    const value = key === 'error' || key === 'invalid' || key === 'required' || key === 'disabled'
      ? field[key].value
      : undefined
    if (value !== undefined)
      return value
  }
  if (form && key === 'disabled' && form.disabled.value)
    return true
  // A submit button turns into a spinner while the form is being sent.
  if (form && name === 'MButton' && key === 'loading' && own('type') === 'submit' && form.pending.value)
    return true
  return undefined
}
