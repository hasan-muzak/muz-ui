import { fileURLToPath } from 'node:url'
import { addTypeTemplate, addVitePlugin, defineNuxtModule } from '@nuxt/kit'
import { collect, componentsRoot } from '../shared/collect-meta'

/**
 * Exposes the components' metadata (`shared/collect-meta.ts`) as `virtual:muz-docs-meta`.
 * The API tables and the playground controls are generated from it, so the docs cannot
 * drift from the code.
 */
const VIRTUAL = 'virtual:muz-docs-meta'
const RESOLVED = `\0${VIRTUAL}`

export default defineNuxtModule({
  meta: { name: 'muz-docs-component-meta' },
  setup() {
    let cache: string | undefined

    addVitePlugin({
      name: 'muz-docs-component-meta',
      resolveId: id => id === VIRTUAL
        ? RESOLVED
        : undefined,
      load(id) {
        if (id !== RESOLVED)
          return
        cache ??= JSON.stringify(collect())
        return `export default ${cache}`
      },
      configureServer(server) {
        // Type-only files (button.ts) are not in the module graph, so watch the folder.
        server.watcher.add(componentsRoot)
      },
      handleHotUpdate({ file, server }) {
        if (!file.startsWith(componentsRoot) || /\.(?:material|normal)\.ts$/.test(file))
          return
        cache = undefined
        for (const environment of Object.values(server.environments)) {
          const module = environment.moduleGraph.getModuleById(RESOLVED)
          if (module)
            environment.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: 'full-reload' })
      },
    })

    addTypeTemplate({
      filename: 'types/muz-docs-meta.d.ts',
      getContents: () => [
        `declare module '${VIRTUAL}' {`,
        `  const meta: Record<string, import('${fileURLToPath(new URL('../shared/meta', import.meta.url))}').ComponentMeta>`,
        '  export default meta',
        '}',
      ].join('\n'),
    })
  },
})
