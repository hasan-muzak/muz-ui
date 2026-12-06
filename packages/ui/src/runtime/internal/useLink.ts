import type { ComputedRef } from 'vue'
import { computed, resolveDynamicComponent } from 'vue'

export interface Link {
  /** Element or component to render. */
  is: string | object
  attrs: Record<string, unknown>
  /** Rendered by the app's router, which marks its own page with `aria-current`. */
  router: boolean
}

/** `https:`, `mailto:` or `//host`: somewhere the router does not go. */
const EXTERNAL = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i

/** Where a `to` without a router goes: its text, or the `path` of a route object. */
function plainHref(to: string | object): string {
  return typeof to === 'string'
    ? to
    : String((to as { path?: string }).path ?? '')
}

/**
 * Turns `to` and `href` into what to render. Call it in setup; the function it returns can be
 * used for any number of items.
 *
 * `to` goes through the app's own link: `NuxtLink` in Nuxt (the module registers it globally,
 * so it prefetches and knows external links), `RouterLink` in a Vue app with vue-router, and
 * an anchor without either. `href` is always a plain anchor.
 */
export function useLinkResolver(): (to?: string | object, href?: string) => Link | undefined {
  const nuxtLink = resolveDynamicComponent('NuxtLink')
  const routerLink = resolveDynamicComponent('RouterLink')
  return (to, href) => {
    if (to !== undefined) {
      if (typeof nuxtLink !== 'string') {
        return {
          is: nuxtLink as object,
          attrs: { to },
          router: true,
        }
      }
      // RouterLink takes only routes of the app.
      if (typeof routerLink !== 'string' && !(typeof to === 'string' && EXTERNAL.test(to))) {
        return {
          is: routerLink as object,
          attrs: { to },
          router: true,
        }
      }
      return {
        is: 'a',
        attrs: {
          href: plainHref(to),
        },
        router: false,
      }
    }
    return href === undefined
      ? undefined
      : {
          is: 'a',
          attrs: { href },
          router: false,
        }
  }
}

/** `to` and `href` props → what to render. */
export function useLink(props: { to?: string | object, href?: string }): ComputedRef<Link | undefined> {
  const resolve = useLinkResolver()
  return computed(() => resolve(props.to, props.href))
}
