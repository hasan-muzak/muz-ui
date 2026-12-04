import type { ComputedRef } from 'vue'
import { computed, resolveDynamicComponent } from 'vue'

export interface Link {
  /** Element or component to render. */
  is: string | object
  attrs: Record<string, unknown>
}

/** `to` and `href` props → what to render. `to` goes through the app's router when there is one. */
export function useLink(props: { to?: string | object, href?: string }): ComputedRef<Link | undefined> {
  const RouterLink = resolveDynamicComponent('RouterLink')
  return computed(() => {
    if (props.to !== undefined) {
      return typeof RouterLink === 'string'
        ? {
            is: 'a',
            attrs: {
              href: String(props.to),
            },
          }
        : {
            is: RouterLink as object,
            attrs: { to: props.to },
          }
    }
    return props.href === undefined
      ? undefined
      : {
          is: 'a',
          attrs: { href: props.href },
        }
  })
}
