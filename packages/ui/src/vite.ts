import type { Plugin } from 'vite'
import type { MuzBuildOptions } from './build/options'
import tailwindcss from '@tailwindcss/vite'
import { fontless } from 'fontless'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { keepLightDark } from './build/light-dark'
import { COMPONENTS, COMPOSABLES, ENTRY_COMPONENTS, PACKAGE_NAME, REGLE_IMPORTS } from './build/manifest'
import { generateAppCss, rootAttributes, symbolFontFamilies } from './build/options'
import { colorSchemeScript } from './runtime/utils/scheme-script'

export type { MuzBuildOptions } from './build/options'

export interface MuzViteOptions extends MuzBuildOptions {
  /**
   * Register Tailwind's Vite plugin. Turn off if you add it yourself.
   * @default true
   */
  tailwind?: boolean
  /**
   * Auto-import `<MButton>` and friends in templates.
   * @default true
   */
  components?: boolean | { dts?: boolean | string }
  /**
   * Auto-import Vue, VueUse, Regle and @badelellc/ui composables.
   * @default true
   */
  autoImport?: boolean | { dts?: boolean | string }
}

const VIRTUAL_CSS = 'virtual:muz-ui.css'
const RESOLVED_CSS = `\0${VIRTUAL_CSS}`

/** Resolver for `unplugin-vue-components`, if you configure that plugin yourself. */
export function MuzResolver(options: { prefix?: string } = {}) {
  const prefix = options.prefix ?? 'M'
  const known = new Set<string>(COMPONENTS)
  return {
    type: 'component' as const,
    resolve: (name: string) => {
      if (!name.startsWith(prefix))
        return
      const base = name.slice(prefix.length)
      if (known.has(base))
        return { name: `M${base}`, from: PACKAGE_NAME }
      if (base in ENTRY_COMPONENTS)
        return { name: `M${base}`, from: ENTRY_COMPONENTS[base]! }
    },
  }
}

/**
 * Everything a plain Vite + Vue app needs:
 *
 *   // vite.config.ts
 *   plugins: [vue(), muz({ theme: 'material', color: '#0b57d0' })]
 *
 * Pass the same options to `createMuz()` in `main.ts` (share them through a
 * `muz.config.ts` file).
 */
export default function muz(options: MuzViteOptions = {}): Plugin[] {
  const plugins: Plugin[] = [
    keepLightDark(),
  ]

  if (options.tailwind !== false) {
    plugins.push(...[
      tailwindcss(),
    ].flat() as Plugin[])
  }

  if (options.fonts !== false) {
    plugins.push(...fontless({
      families: symbolFontFamilies(options),
    }) as Plugin[])
  }

  if (options.components !== false) {
    const dts = typeof options.components === 'object'
      ? options.components.dts
      : undefined
    plugins.push(Components({
      dts: dts ?? true,
      resolvers: [
        MuzResolver({ prefix: options.prefix }),
      ],
    }) as Plugin)
  }

  if (options.autoImport !== false) {
    const dts = typeof options.autoImport === 'object'
      ? options.autoImport.dts
      : undefined
    plugins.push(AutoImport({
      dts: dts ?? true,
      imports: [
        'vue',
        '@vueuse/core',
        REGLE_IMPORTS,
        {
          [PACKAGE_NAME]: [...COMPOSABLES],
        },
      ],
    }) as Plugin)
  }

  plugins.push({
    name: 'muz-ui',
    enforce: 'pre',
    config() {
      return {
        // The package ships Vue SFCs; they must go through the Vue plugin, not the dep optimiser.
        optimizeDeps: {
          exclude: [PACKAGE_NAME],
        },
        ssr: {
          noExternal: [PACKAGE_NAME],
        },
      }
    },
    resolveId(id) {
      if (id === VIRTUAL_CSS)
        return RESOLVED_CSS
    },
    load(id) {
      if (id === RESOLVED_CSS)
        return generateAppCss(options)
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const attrs = Object.entries(rootAttributes(options))
          .filter(([name]) => !html.includes(name))
          .map(([name, value]) => ` ${name}="${value}"`)
          .join('')
        return {
          html: attrs
            ? html.replace(/<html(?=[\s>])/i, `<html${attrs}`)
            : html,
          tags: [
            {
              // Sets light/dark on <html> before first paint.
              tag: 'script',
              children: colorSchemeScript({ storageKey: options.storageKey, scheme: options.scheme }),
              injectTo: 'head-prepend',
            },
            {
              tag: 'script',
              attrs: { type: 'module' },
              children: `import ${JSON.stringify(VIRTUAL_CSS)}`,
              injectTo: 'head',
            },
          ],
        }
      },
    },
  })

  return plugins
}
