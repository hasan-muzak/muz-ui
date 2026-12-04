import type { MuzConfig } from '../config'
import { defineNuxtPlugin, useAppConfig, useHead } from 'nuxt/app'
import { createMuz } from '../plugin'
import { colorSchemeScript } from '../utils/scheme-script'
import { varsToStyle } from '../utils/tokens'

export default defineNuxtPlugin({
  name: 'muz-ui',
  enforce: 'pre',
  setup(nuxtApp) {
    const config = (useAppConfig() as { muz?: MuzConfig }).muz ?? {}

    // The head manager owns <html>, so the attributes are in the server-rendered markup.
    const muz = createMuz({ ...config, syncRoot: false })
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
