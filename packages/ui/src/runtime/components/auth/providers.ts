import type { PropType } from 'vue'
import type { AuthProvider } from './auth'
import type { AuthLogoArt } from './logos'
import { defineComponent, h, useId } from 'vue'
import MIcon from '../icon/Icon.vue'
import { AUTH_LOGOS } from './logos'

/** The providers the page knows by name. Their logos are in `logos.ts`. */
export const AUTH_PROVIDERS: Record<string, AuthProvider> = {
  google: { id: 'google', label: 'Google' },
  apple: { id: 'apple', label: 'Apple' },
  microsoft: { id: 'microsoft', label: 'Microsoft' },
  github: { id: 'github', label: 'GitHub' },
  gitlab: { id: 'gitlab', label: 'GitLab' },
  bitbucket: { id: 'bitbucket', label: 'Bitbucket' },
  atlassian: { id: 'atlassian', label: 'Atlassian' },
  slack: { id: 'slack', label: 'Slack' },
  discord: { id: 'discord', label: 'Discord' },
  x: { id: 'x', label: 'X' },
  facebook: { id: 'facebook', label: 'Facebook' },
  linkedin: { id: 'linkedin', label: 'LinkedIn' },
  twitch: { id: 'twitch', label: 'Twitch' },
  figma: { id: 'figma', label: 'Figma' },
  notion: { id: 'notion', label: 'Notion' },
  okta: { id: 'okta', label: 'Okta' },
  auth0: { id: 'auth0', label: 'Auth0' },
  zoom: { id: 'zoom', label: 'Zoom' },
  // Not companies: a step of the page, and a key on the device.
  sso: {
    id: 'sso',
    label: 'SSO',
    icon: 'key',
    step: 'sso',
  },
  passkey: { id: 'passkey', label: 'a passkey', icon: 'passkey' },
}

/** A provider by name, or the app's own over ours of the same `id`. */
export function resolveProvider(provider: string | AuthProvider): AuthProvider {
  const id = typeof provider === 'string'
    ? provider
    : provider.id
  const known = AUTH_PROVIDERS[id]
  return typeof provider === 'string'
    ? known ?? { id, label: id }
    : {
        ...known,
        ...provider,
      }
}

/**
 * An SVG as markup, as icones.js.org and design tools copy it, split into what the page draws.
 * Without a `viewBox` the width and height make one.
 */
export function parseSvg(markup: string): AuthLogoArt | undefined {
  const match = /^<svg\b([^>]*)>([\s\S]*)<\/svg>$/i.exec(markup.trim())
  if (!match)
    return undefined
  const attrs = match[1]!
  const read = (name: string): string | undefined => new RegExp(`\\s${name}="([^"]+)"`, 'i').exec(attrs)?.[1]
  const width = Number.parseFloat(read('width') ?? '')
  const height = Number.parseFloat(read('height') ?? '')
  const viewBox = read('viewBox') ?? (width && height
    ? `0 0 ${width} ${height}`
    : '0 0 24 24')
  return {
    viewBox,
    body: match[2]!.trim(),
  }
}

/** Ids inside a drawing get a prefix, so that two of the same logo on a page do not share a gradient. */
function uniqueIds(body: string, prefix: string): string {
  return body.replace(/(id="|url\(#|href="#)([^")]+)/g, (_, before: string, id: string) => `${before}${prefix}${id}`)
}

/**
 * The mark of a provider: a picture, an SVG of ours or the app's, or a Material Symbols icon.
 * Decorative, as the button says the name.
 */
export const AuthLogo = defineComponent({
  name: 'AuthLogo',
  props: {
    provider: { type: Object as PropType<AuthProvider>, required: true },
  },
  setup(props) {
    const prefix = `${useId()}-`
    return () => {
      const { provider } = props
      if (provider.src)
        return h('img', { 'src': provider.src, 'alt': '', 'aria-hidden': 'true' })
      const art: AuthLogoArt | undefined = typeof provider.logo === 'object'
        ? provider.logo
        : provider.logo?.trimStart().startsWith('<')
          ? parseSvg(provider.logo)
          : AUTH_LOGOS[provider.logo ?? (provider.icon ? '' : provider.id)]
      if (art) {
        return h('svg', {
          'viewBox': art.viewBox,
          'aria-hidden': 'true',
          'focusable': 'false',
          'fill': art.mono ? 'currentColor' : undefined,
          'innerHTML': uniqueIds(art.body, prefix),
        })
      }
      return provider.icon
        ? h(MIcon, { name: provider.icon })
        : null
    }
  },
})
