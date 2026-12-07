import type { ComponentMeta } from './meta'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { parse } from 'vue/compiler-sfc'
import { apiMarkdown } from './api-markdown'

/**
 * A docs page as Markdown, for people who paste it into a chat and for coding agents. It is
 * written from the page's own template, so it says what the page says: the text, the code of
 * every example and snippet, and the API tables. The interactive playground is left out.
 */

/** Where the docs keep what a page shows. */
export interface DocsFiles {
  /** `docs/app/pages` */
  pages: string
  /** `docs/app/demos` */
  demos: string
  /** `docs/snippets` */
  snippets: string
  /** Repository path → link to it. */
  source: (path: string) => string
}

// The node and prop kinds of Vue's template AST that pages use.
const ELEMENT = 1
const TEXT = 2
const ATTRIBUTE = 6

interface Node {
  type: number
  tag?: string
  content?: string
  props?: Array<{ type: number, name: string, value?: { content: string }, arg?: { content: string }, exp?: { content: string } }>
  children?: Node[]
}

/** The page file of a route: `/components/button` → `components/button.vue`, `/` → `index.vue`. */
export function pageFile(route: string, files: DocsFiles): string | undefined {
  const path = route.replace(/\/$/, '') || '/index'
  for (const candidate of [`${path}.vue`, `${path}/index.vue`]) {
    const file = join(files.pages, candidate)
    if (existsSync(file))
      return file
  }
  return undefined
}

function attribute(node: Node, name: string): string | undefined {
  return node.props?.find(prop => prop.type === ATTRIBUTE && prop.name === name)?.value?.content
}

const LANGUAGES: Record<string, string> = {
  '.ts': 'ts',
  '.js': 'js',
  '.vue': 'vue',
  '.css': 'css',
  '.sh': 'sh',
  '.json': 'json',
  '.html': 'html',
  '.md': 'md',
}

/** A fenced block whose fence is longer than any run of backticks inside. */
function fence(code: string, lang: string, title?: string): string {
  const longest = Math.max(2, ...[
    ...code.matchAll(/`+/g),
  ].map(match => match[0].length))
  const ticks = '`'.repeat(longest + 1)
  return `${ticks}${lang}${title
    ? ` [${title}]`
    : ''}\n${code.trimEnd()}\n${ticks}`
}

/** Inline code, with enough backticks around it. */
function inlineCode(text: string): string {
  const longest = Math.max(0, ...[
    ...text.matchAll(/`+/g),
  ].map(match => match[0].length))
  const ticks = '`'.repeat(longest + 1)
  return longest
    ? `${ticks} ${text} ${ticks}`
    : `${ticks}${text}${ticks}`
}

function textOf(node: Node): string {
  if (node.type === TEXT)
    return node.content ?? ''
  return (node.children ?? []).map(textOf).join('')
}

/** Text with its marks: code, links, emphasis, keys. Whitespace is collapsed. */
function inline(nodes: Node[] = []): string {
  return nodes.map((node) => {
    if (node.type === TEXT)
      return (node.content ?? '').replace(/\s+/g, ' ')
    if (node.type !== ELEMENT)
      return ''
    const inner = inline(node.children)
    switch (node.tag) {
      case 'code':
      case 'kbd':
      case 'MKbd':
        return inlineCode(textOf(node).replace(/\s+/g, ' ').trim())
      case 'strong':
      case 'b':
        return `**${inner.trim()}**`
      case 'em':
      case 'i':
        return `_${inner.trim()}_`
      case 'br':
        return '\n'
      case 'NuxtLink':
      case 'a': {
        const href = attribute(node, 'to') ?? attribute(node, 'href')
        return href
          ? `[${inner.trim()}](${href})`
          : inner
      }
      default:
        return inner
    }
  }).join('')
}

function tidy(text: string): string {
  return text.replace(/ *\n */g, '\n').replace(/ {2,}/g, ' ').trim()
}

interface Context {
  files: DocsFiles
  meta: Record<string, ComponentMeta>
  /** Heading level of a section at this depth. */
  level: number
  /** The API heading is written once, before the first table. */
  api: { written: boolean }
}

/** The blocks inside an element: paragraphs, lists, sections, examples, snippets, API tables. */
function blocks(nodes: Node[] = [], context: Context): string[] {
  const out: string[] = []
  // Text and inline elements directly in a block element form one paragraph.
  let run: Node[] = []
  const flush = (): void => {
    const text = tidy(inline(run))
    if (text)
      out.push(text)
    run = []
  }
  for (const node of nodes) {
    if (node.type === TEXT || (node.type === ELEMENT && isInline(node.tag!))) {
      run.push(node)
      continue
    }
    flush()
    if (node.type !== ELEMENT)
      continue
    out.push(...block(node, context))
  }
  flush()
  return out
}

const INLINE = new Set([
  'code',
  'kbd',
  'MKbd',
  'strong',
  'b',
  'em',
  'i',
  'br',
  'a',
  'NuxtLink',
  'span',
])
function isInline(tag: string): boolean {
  return INLINE.has(tag)
}

function block(node: Node, context: Context): string[] {
  switch (node.tag) {
    case 'p': {
      const text = tidy(inline(node.children))
      return text
        ? [text]
        : []
    }
    case 'ul':
    case 'ol': {
      const items = (node.children ?? []).filter(child => child.type === ELEMENT && child.tag === 'li')
      return [
        items.map((item, index) => `${node.tag === 'ol'
          ? `${index + 1}.`
          : '-'} ${tidy(inline(item.children))}`).join('\n'),
      ]
    }
    case 'h2':
    case 'h3':
      return [`${'#'.repeat(context.level)} ${tidy(inline(node.children))}`]
    case 'DocsSection':
      return [
        `${'#'.repeat(context.level)} ${attribute(node, 'title') ?? ''}`,
        ...blocks(node.children, { ...context, level: context.level + 1 }),
      ]
    case 'DocsDemo': {
      const name = attribute(node, 'name')
      const file = name && join(context.files.demos, `${name}.vue`)
      if (!file || !existsSync(file))
        throw new Error(`DocsDemo "${name}" has no file at app/demos/${name}.vue`)
      return [
        fence(readFileSync(file, 'utf8').trim(), 'vue'),
      ]
    }
    case 'DocsCode': {
      const name = attribute(node, 'file')
      const file = name && join(context.files.snippets, name)
      if (!file || !existsSync(file))
        throw new Error(`DocsCode "${name}" has no file at docs/snippets/${name}`)
      return [
        fence(readFileSync(file, 'utf8'), LANGUAGES[extname(file)] ?? '', attribute(node, 'title')),
      ]
    }
    case 'DocsApi': {
      const name = attribute(node, 'component')
      const meta = name && context.meta[name]
      if (!meta)
        return []
      const out = context.api.written
        ? []
        : ['## API']
      context.api.written = true
      return [
        ...out,
        apiMarkdown(meta, { heading: 3, source: context.files.source }),
      ]
    }
    // Interactive only: its controls say nothing without the page.
    case 'DocsPlayground':
      return []
    default:
      return blocks(node.children, context)
  }
}

function findPage(nodes: Node[] = []): Node | undefined {
  for (const node of nodes) {
    if (node.type !== ELEMENT)
      continue
    if (node.tag === 'DocsPage')
      return node
    const found = findPage(node.children)
    if (found)
      return found
  }
  return undefined
}

/**
 * The Markdown of the page at `route`, or `undefined` when there is no such page or it is not
 * a docs page (`DocsPage`). `url` is where the page is read, for the line under the title.
 */
export function pageMarkdown(route: string, files: DocsFiles, meta: Record<string, ComponentMeta>, url?: string): string | undefined {
  const file = pageFile(route, files)
  if (!file)
    return undefined
  const ast = parse(readFileSync(file, 'utf8')).descriptor.template?.ast as Node | undefined
  const page = findPage(ast?.children)
  if (!page)
    return undefined
  const title = attribute(page, 'title') ?? ''
  const description = attribute(page, 'description')
  const component = attribute(page, 'component')
  const out = [`# ${title}`]
  if (description)
    out.push(`> ${description}`)
  if (url)
    out.push(`Source: ${url}`)
  if (component && meta[component])
    out.push(fence(`import { ${component} } from '${meta[component].from}'`, 'ts'))
  out.push(...blocks(page.children, {
    files,
    meta,
    level: 2,
    api: { written: false },
  }))
  return `${out.join('\n\n')}\n`
}

/** Every route that has a docs page, for prerendering their Markdown. */
export function markdownRoutes(routes: string[], files: DocsFiles): string[] {
  return routes.filter(route => pageFile(route, files)).map(route => `${route === '/'
    ? '/index'
    : route.replace(/\/$/, '')}.md`)
}

/** The route of every page file under `pages`, without dynamic ones: `/`, `/components/button`. */
export function docsRoutes(pages: string, base = ''): string[] {
  return readdirSync(pages, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory())
      return docsRoutes(join(pages, entry.name), `${base}/${entry.name}`)
    if (!entry.name.endsWith('.vue') || entry.name.includes('['))
      return []
    const name = entry.name.slice(0, -4)
    return [
      name === 'index'
        ? base || '/'
        : `${base}/${name}`,
    ]
  })
}

/** Problems in the Markdown of every page: a tag left in the text, or a page that cannot be read. */
export function markdownProblems(files: DocsFiles, meta: Record<string, ComponentMeta>): string[] {
  const problems: string[] = []
  for (const route of docsRoutes(files.pages)) {
    try {
      const markdown = pageMarkdown(route, files, meta)
      if (markdown === undefined)
        continue
      const prose = markdown.replace(/(`{3,})[\s\S]*?\1/g, '').replace(/`[^`\n]*`/g, '')
      for (const tag of prose.match(/<\/?[A-Z][^>]*>/gi) ?? [])
        problems.push(`${route}: ${tag} is left in the Markdown`)
    }
    catch (error) {
      problems.push(`${route}: ${(error as Error).message}`)
    }
  }
  return problems
}
