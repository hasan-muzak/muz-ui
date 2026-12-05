import type { ComponentDefaults } from '../config'
import { getCurrentInstance, inject, provide } from 'vue'
import { CONTROLS, FIELD, FORM, fromContext } from '../internal/formContext'
import { useMuzContext } from './useMuz'

const hyphenate = (key: string): string => key.replace(/\B([A-Z])/g, '-$1').toLowerCase()

/**
 * Layer provider-level default props under a component's own props.
 *
 *   const _props = withDefaults(defineProps<ButtonProps>(), { variant: 'filled' })
 *   const props = useDefaults(_props, 'MButton')
 *
 * Order of precedence: prop passed by the parent → the `MField` and `MForm` around a
 * control (its error, `required`, `disabled`; a submit button's `loading`) → `defaults`
 * from the nearest provider → the component's built-in default.
 *
 * IMPORTANT: read props as `props.x` everywhere, including the template. A bare `x` in the
 * template reads Vue's own props and skips provider defaults.
 */
export function useDefaults<T extends object>(props: T, name: keyof ComponentDefaults): T {
  const instance = getCurrentInstance()
  const { defaults } = useMuzContext()

  const isControl = CONTROLS.has(name)
  const field = isControl
    ? inject(FIELD, null)
    : null
  const form = isControl || name === 'MButton'
    ? inject(FORM, null)
    : null
  // The field is this control's; the controls it is made of have none.
  if (field)
    provide(FIELD, null)

  const passed = (key: string): boolean => {
    const given = instance?.vnode.props
    // `undefined` counts as not passed, as it does for Vue's own defaults.
    return !!given && (given[key] !== undefined || given[hyphenate(key)] !== undefined)
  }
  const own = (key: string): unknown => (props as Record<string, unknown>)[key]

  return new Proxy(props, {
    get(target, key, receiver) {
      if (typeof key === 'string' && !passed(key)) {
        if (field || form) {
          const fromForm = fromContext(key, name, field, form, own)
          if (fromForm !== undefined)
            return fromForm
        }
        const fromProvider = (defaults.value[name] as Record<string, unknown> | undefined)?.[key]
        if (fromProvider !== undefined)
          return fromProvider
      }
      return Reflect.get(target, key, receiver)
    },
  })
}
