import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { addServerTemplate, addTypeTemplate, defineNuxtModule } from '@nuxt/kit'
import { collect } from '../shared/collect-meta'
import { docsRoutes, markdownRoutes } from '../shared/page-markdown'

/**
 * Every docs page is also Markdown, at its path with `.md`: `/components/button.md`. The
 * server writes it from the page (`shared/page-markdown.ts`); `server/middleware/markdown.ts`
 * answers. `/llms.txt` and `/llms-full.txt` are served from the repository root too.
 *
 * The server gets the components' metadata and the folders through `#muz-docs-markdown`.
 */
const app = fileURLToPath(new URL('../app', import.meta.url))
const root = fileURLToPath(new URL('../..', import.meta.url))

export default defineNuxtModule({
  meta: { name: 'muz-docs-page-markdown' },
  setup(_, nuxt) {
    const repository = (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { repository: { url: string } }).repository.url
    const folders = {
      pages: join(app, 'pages'),
      demos: join(app, 'demos'),
      snippets: fileURLToPath(new URL('../snippets', import.meta.url)),
      root,
      repository,
    }

    // The metadata is read when the server is built, not when Nuxt starts.
    addServerTemplate({
      filename: '#muz-docs-markdown',
      getContents: () => [
        `export const folders = ${JSON.stringify(folders)}`,
        `export const meta = ${JSON.stringify(collect())}`,
      ].join('\n'),
    })

    nuxt.hook('nitro:config', (config) => {
      // A static build writes every page's Markdown next to its HTML.
      const files = {
        ...folders,
        source: (path: string) => `${repository}/blob/main/${path}`,
      }
      config.prerender ??= {}
      config.prerender.routes = [
        ...(config.prerender.routes ?? []),
        ...markdownRoutes(docsRoutes(folders.pages), files),
        '/llms.txt',
        '/llms-full.txt',
      ]
    })

    addTypeTemplate({
      filename: 'types/muz-docs-markdown.d.ts',
      getContents: () => [
        `declare module '#muz-docs-markdown' {`,
        `  export const folders: { pages: string, demos: string, snippets: string, root: string, repository: string }`,
        `  export const meta: Record<string, import('${fileURLToPath(new URL('../shared/meta', import.meta.url))}').ComponentMeta>`,
        '}',
      ].join('\n'),
    }, { nitro: true, nuxt: false })
  },
})
