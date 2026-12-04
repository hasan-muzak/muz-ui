import type { ComponentDefaults } from '../config'
import { getCurrentInstance } from 'vue'
import { useMuzContext } from './useMuz'

const hyphenate = (key: string): string => key.replace(/\B([A-Z])/g, '-$1').toLowerCase()

/**
 * Layer provider-level default props under a component's own props.
 *
 *   const _props = withDefaults(defineProps<ButtonProps>(), { variant: 'filled' })
 *   const props = useDefaults(_props, 'MButton')
 *
 * Order of precedence: prop passed by the parent → `defaults` from the nearest
 * provider → the component's built-in default.
 *
 * IMPORTANT: read props as `props.x` everywhere, including the template. A bare
 * `x` in the template reads Vue's own props and skips provider defaults.
 */
export function useDefaults<T extends object>(props: T, name: keyof ComponentDefaults): T {
  const instance = getCurrentInstance()
  const { defaults } = useMuzContext()

  const passed = (key: string): boolean => {
    const given = instance?.vnode.props
    // `undefined` counts as not passed, as it does for Vue's own defaults.
    return !!given && (given[key] !== undefined || given[hyphenate(key)] !== undefined)
  }

  return new Proxy(props, {
    get(target, key, receiver) {
      if (typeof key === 'string' && !passed(key)) {
        const fromProvider = (defaults.value[name] as Record<string, unknown> | undefined)?.[key]
        if (fromProvider !== undefined)
          return fromProvider
      }
      return Reflect.get(target, key, receiver)
    },
  })
}
