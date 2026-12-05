import type { MuzConfig } from '../config'
import { defineNuxtPlugin, useAppConfig, useHead } from 'nuxt/app'
import { createMuz } from '../plugin'
import { cookieStorage } from '../utils/cookie'
import { colorSchemeScript } from '../utils/scheme-script'
import { varsToStyle } from '../utils/tokens'

export default defineNuxtPlugin({
  name: 'muz-ui',
  enforce: 'pre',
  setup(nuxtApp) {
    const config = (useAppConfig() as { muz?: MuzConfig }).muz ?? {}

    // Cookies, so the server renders a visitor's choices, such as a folded sidebar.
    const storage = cookieStorage(() => {
      // The request, as h3 has it: Web headers, or Node's before them.
      const event = nuxtApp.ssrContext?.event as { headers?: Headers, node?: { req?: { headers?: { cookie?: string } } } } | undefined
      return event?.headers?.get('cookie') ?? event?.node?.req?.headers?.cookie ?? undefined
    })
    // The head manager owns <html>, so the attributes are in the server-rendered markup.
    const muz = createMuz({
      ...config,
      syncRoot: false,
      storage,
    })
    nuxtApp.vueApp.use(muz)

    useHead({
      htmlAttrs: {
        'data-mz-theme': () => muz.rootAttrs.value['data-mz-theme'],
        'data-mz-shape': () => muz.rootAttrs.value['data-mz-shape'],
        'data-mz-motion': () => muz.rootAttrs.value['data-mz-motion'],
        'style': () => varsToStyle(muz.rootVars.value) || undefined,
      },
      script: [
        {
          key: 'muz-color-scheme',
          innerHTML: colorSchemeScript({ storageKey: config.storageKey, scheme: config.scheme }),
          tagPosition: 'head',
          tagPriority: 'critical',
        },
      ],
    })

    return {
      provide: { muz },
    }
  },
})
