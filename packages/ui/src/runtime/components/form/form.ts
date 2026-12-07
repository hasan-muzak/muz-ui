import type { ClassValue } from '../../utils/tv'

/**
 * What `MForm` needs of a validation: Regle's `r$`, or anything with the same two methods.
 * `$validate` marks every field as touched and says whether the values are valid.
 */
export interface FormValidation {
  $validate: () => Promise<{ valid: boolean, data?: unknown }>
  $reset?: (options?: { toInitialState?: boolean }) => void
}

/**
 * What `MFormField` reads of a field: one field of Regle's `r$`, such as `r$.email`, or
 * anything with the same members.
 */
export interface FormFieldValidation {
  /** Messages of the rules that fail. */
  $errors: string[] | unknown
  /** It fails a rule and has been touched, so its message is shown. */
  $error: boolean
  /** Marks it as touched, when it is left. */
  $touch?: () => void
  /** Its rules, of which an active `required` (or `requiredIf`) marks it as required. */
  $rules?: FormFieldRules
  /** The list itself, when the field is a list: Regle has its rules here. */
  $self?: { $rules?: FormFieldRules }
}

/** The rules of a field, as Regle has them. */
export type FormFieldRules = Record<string, { $type?: string, $active?: boolean }>

/** Named parts that accept extra classes through the `ui` prop. */
export interface FormSlots {
  /** The `<form>`, with its fields below each other. */
  root?: string
}

export interface FormProps {
  /** Regle's `r$`. It validates when the form is sent, and the form sends only valid values. Without it the browser validates. */
  regle?: FormValidation
  /**
   * Called with valid values: Regle's `data`, or the form's `FormData` without `regle`. While a promise it returns is
   * running the form is pending, and its submit buttons show a spinner. Bind it as `@submit`.
   */
  // A prop and not an event, so the form can wait for it.
  onSubmit?: (data: any, event: SubmitEvent) => unknown
  /** Called with Regle's result when the values are not valid, after the first invalid field has focus. Bind it as `@invalid`. */
  onInvalid?: (result: unknown) => void
  /** Turns off every field and button in it. */
  disabled?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FormSlots
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface FormFieldSlots {
  /** Around the control it hands its state to. */
  root?: string
}

export interface FormFieldProps {
  /** One field of Regle's `r$`, such as `r$.email`. Its first message, `required` and invalid state go to the control inside. */
  field?: FormFieldValidation
  /** A message of its own, such as one from the server. It wins over the field's. */
  error?: string
  /** Marks the control as invalid without a message. */
  invalid?: boolean
  /** Marks the control as required. Read from the field's rules when not set. */
  required?: boolean
  disabled?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FormFieldSlots
}
