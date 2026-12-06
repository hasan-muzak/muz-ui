import type { ComputedRef } from 'vue'
import type { FormFieldValidation, FormValidation } from '../form/form'
import { reactive } from 'vue'

/** A check of one field: its message when it fails. */
export type AuthCheck = () => string | undefined

export interface AuthValidation {
  /** What `MForm` takes as `regle`. */
  form: FormValidation
  /** What `MFormField` takes as `field`. */
  field: (name: string) => FormFieldValidation
  /** Forgets what was touched, for a new step. */
  reset: () => void
}

/**
 * The few checks of the page, in the shape `MForm` and `MFormField` read from Regle: a field
 * complains once it has been left or the form was sent, and the form sends only valid values.
 * Regle itself is for the app's forms; these checks change with the step and the texts, which
 * is a few lines here and a fight with its types there.
 */
export function useAuthValidation(checks: ComputedRef<Record<string, AuthCheck[]>>, data: () => unknown): AuthValidation {
  const touched = reactive(new Set<string>())
  const message = (name: string): string | undefined => {
    for (const check of checks.value[name] ?? []) {
      const failed = check()
      if (failed)
        return failed
    }
    return undefined
  }
  const fields = new Map<string, FormFieldValidation>()
  return {
    form: {
      async $validate() {
        const names = Object.keys(checks.value)
        names.forEach(name => touched.add(name))
        const valid = names.every(name => !message(name))
        return {
          valid,
          data: valid
            ? data()
            : undefined,
        }
      },
      $reset: () => touched.clear(),
    },
    field(name) {
      let field = fields.get(name)
      if (!field) {
        field = {
          get $errors() {
            const failed = message(name)
            return failed
              ? [failed]
              : []
          },
          get $error() {
            return touched.has(name) && !!message(name)
          },
          $touch: () => touched.add(name),
        }
        fields.set(name, field)
      }
      return field
    },
    reset: () => touched.clear(),
  }
}
