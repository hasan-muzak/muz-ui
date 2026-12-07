import type { AddonThemeName } from './build/manifest'
import type { MuzBuildOptions } from './build/options'
import type { MuzConfig } from './runtime/config'
import { addComponentsDir, addImports, addPlugin, addPluginTemplate, addTemplate, addVitePlugin, createResolver, defineNuxtModule, installModule } from '@nuxt/kit'
import tailwindcss from '@tailwindcss/vite'
import { defu } from 'defu'
import { keepLightDark } from './build/light-dark'
import { COMPOSABLES, THEME_ADDONS } from './build/manifest'
import { generateAppCss, resolveThemes, runtimeConfig, symbolFontFamilies } from './build/options'

export interface ModuleOptions extends MuzBuildOptions {
  /**
   * Register Tailwind's Vite plugin. Turn off if another module already does.
   * @default true
   */
  tailwind?: boolean
  /**
   * Install @vueuse/nuxt so every VueUse composable is auto-imported.
   * @default true
   */
  vueuse?: boolean
  /**
   * Install @regle/nuxt for form validation (`useRegle` and helpers auto-imported).
   * @default true
   */
  regle?: boolean
}

declare module '@nuxt/schema' {
  interface AppConfigInput {
    /** Runtime settings for @badelellc/ui. Overrides `muz` in nuxt.config. */
    muz?: MuzConfig
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@badelellc/ui',
    configKey: 'muz',
    compatibility: { nuxt: '>=4.0.0' },
  },
  defaults: {
    prefix: 'M',
    theme: 'material',
    fonts: true,
    tailwind: true,
    vueuse: true,
    regle: true,
  },
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    // Runtime settings travel through app.config, so `app.config.ts` can override them.
    const appConfig = nuxt.options.appConfig as { muz?: MuzConfig }
    appConfig.muz = defu(appConfig.muz, runtimeConfig(options))

    if (options.tailwind)
      addVitePlugin(tailwindcss())

    addVitePlugin(keepLightDark())

    addComponentsDir({
      path: resolve('./runtime/components'),
      prefix: options.prefix,
      pathPrefix: false,
      extensions: ['vue'],
    })

    // Components with `to` look `NuxtLink` up by name at runtime, as they do `RouterLink` in a
    // Vue app; Nuxt only imports it into templates that name it, so it is made global.
    nuxt.hook('components:extend', (components) => {
      const link = components.find(component => component.pascalName === 'NuxtLink')
      if (link && !link.global)
        link.global = true
    })

    addImports(COMPOSABLES.map(name => ({
      name,
      from: resolve('./runtime/composables/index'),
    })))

    addPlugin(resolve('./runtime/nuxt/plugin'))

    // Add-on themes named in `theme` or `themes` are registered before anything renders.
    const addons = resolveThemes(options).filter((name): name is AddonThemeName => name in THEME_ADDONS)
    if (addons.length) {
      addPluginTemplate({
        filename: 'muz-ui-themes.mjs',
        getContents: () => [
          `import { defineNuxtPlugin } from 'nuxt/app'`,
          `import { registerTheme } from ${JSON.stringify(resolve('./runtime/utils/themes'))}`,
          ...addons.map(name => `import { ${THEME_ADDONS[name]} } from ${JSON.stringify(resolve(`./runtime/themes/${name}/index`))}`),
          `export default defineNuxtPlugin({ name: 'muz-ui-themes', enforce: 'pre', setup() { ${addons.map(name => `registerTheme(${THEME_ADDONS[name]})`).join('; ')} } })`,
        ].join('\n'),
      })
    }

    // Brand scheme + symbol font declarations, generated from the options.
    const css = addTemplate({
      filename: 'muz-ui.css',
      write: true,
      getContents: () => generateAppCss(options),
    })
    nuxt.options.css.push(css.dst)

    if (options.fonts) {
      await installModule('@nuxt/fonts', {
        families: symbolFontFamilies(options),
      })
    }

    if (options.vueuse)
      await installModule('@vueuse/nuxt')

    if (options.regle)
      await installModule('@regle/nuxt')
  },
})
