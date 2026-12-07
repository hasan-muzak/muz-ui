import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { folders, meta } from '#muz-docs-markdown'
import { pageMarkdown } from '../../shared/page-markdown'

/**
 * `/<page>.md` is the page as Markdown, and `/llms.txt` and `/llms-full.txt` are the files at
 * the repository root. Everything else goes on to the pages.
 */
export default defineEventHandler((event) => {
  const path = event.path.split('?')[0]!
  if (path === '/llms.txt' || path === '/llms-full.txt') {
    setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
    return readFileSync(join(folders.root, path.slice(1)), 'utf8')
  }
  if (!path.endsWith('.md'))
    return
  const route = path.slice(0, -3) === '/index'
    ? '/'
    : path.slice(0, -3)
  const files = {
    ...folders,
    source: (file: string) => `${folders.repository}/blob/main/${file}`,
  }
  const markdown = pageMarkdown(route, files, meta, `${getRequestURL(event).origin}${route}`)
  if (markdown === undefined)
    throw createError({ statusCode: 404, statusMessage: 'No such page' })
  setResponseHeader(event, 'content-type', 'text/markdown; charset=utf-8')
  return markdown
})
