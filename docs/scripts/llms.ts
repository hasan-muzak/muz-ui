/**
 * Writes `llms.txt` and `llms-full.txt` at the root of the repository, for coding agents
 * that build apps with @badelellc/ui. Everything in them comes from the code: the groups and
 * descriptions from the docs navigation, the components on each page from the page, the
 * setup from project.md, and props, slots, events and parts from the components' types.
 *
 * `pnpm gen:llms` writes them; `pnpm gen:llms --check` fails when they are out of date.
 */
import type { ComponentMeta } from '../shared/meta'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { COMPONENTS, COMPOSABLES, PACKAGE_NAME } from '../../packages/ui/src/build/manifest'
import { ACCENT_FAMILIES, SURFACE_ROLES } from '../../packages/ui/src/runtime/color/roles'
import { PAGE_GROUPS } from '../app/utils/nav'
import { collect } from '../shared/collect-meta'

const root = fileURLToPath(new URL('../..', import.meta.url))
const pages = fileURLToPath(new URL('../app/pages', import.meta.url))
const repository = (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { repository: { url: string } }).repository.url
const source = (path: string): string => `${repository}/blob/main/${path}`

const SUMMARY = 'A Vue 3 and Nuxt UI framework on Tailwind CSS v4: ready-made components with a Material and a Normal theme, light and dark schemes, server rendering, VueUse, Reka UI, Material Symbols and Regle.'

/** One docs page: what it is for, and the components it documents. */
interface Page {
  title: string
  path: string
  description: string
  components: string[]
}

function pagesOf(): { title: string, pages: Page[] }[] {
  return PAGE_GROUPS.map(group => ({
    title: group.title,
    pages: group.pages.flatMap((page) => {
      const file = join(pages, `${page.to}.vue`)
      if (!existsSync(file))
        return []
      const text = readFileSync(file, 'utf8')
      const components = [
        ...text.matchAll(/<DocsApi component="(M\w+)"/g),
      ].map(match => match[1]!)
      if (!components.length)
        return []
      const description = /<DocsPage[^>]*?\sdescription="([^"]*)"/.exec(text)?.[1] ?? page.description
      return [
        {
          title: page.title,
          path: `docs/app/pages${page.to}.vue`,
          description,
          components,
        },
      ]
    }),
  })).filter(group => group.pages.length)
}

/** The Nuxt and Vite setup, as project.md has it. */
function setup(): string {
  const text = readFileSync(join(root, 'project.md'), 'utf8')
  const start = text.indexOf('## 6. Usage')
  const end = text.indexOf('\n---', start)
  if (start < 0 || end < 0)
    throw new Error('project.md has no "## 6. Usage" section ending in ---.')
  return text.slice(start, end).replace('## 6. Usage', '## Setup').replace(/^### /gm, '### ').trim()
}

const cell = (text: string | undefined): string => (text ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim()

function api(meta: ComponentMeta): string {
  const out = [
    `#### ${meta.name}`,
    '',
    '```ts',
    `import { ${meta.name} } from '${meta.from}'`,
    '```',
    '',
    `Source: ${source(`packages/ui/src/runtime/${meta.file}`)}`,
  ]
  if (meta.props.length) {
    out.push('', '| Prop | Type | Default | Description |', '|---|---|---|---|')
    for (const prop of meta.props) {
      out.push(`| \`${prop.name}\`${prop.required ? ' (required)' : ''} | \`${cell(prop.type)}\` | ${prop.default
        ? `\`${cell(prop.default)}\``
        : ''} | ${cell(prop.description)} |`)
    }
  }
  if (meta.slots.length) {
    out.push('', '| Slot | Description |', '|---|---|')
    for (const slot of meta.slots)
      out.push(`| \`${slot.name}\` | ${cell(slot.description)} |`)
  }
  if (meta.events.length) {
    out.push('', '| Event | Payload | Description |', '|---|---|---|')
    for (const event of meta.events)
      out.push(`| \`${event.name}\` | \`${cell(event.type)}\` | ${cell(event.description)} |`)
  }
  if (meta.parts.length)
    out.push('', `Parts for \`ui\`: ${meta.parts.map(part => `\`${part}\``).join(', ')}.`)
  return out.join('\n')
}

const CONVENTIONS = `## How the components work

- Every component is \`M\` + its name (\`MButton\`). The Nuxt module and the Vite plugin auto-import them, and the composables.
- \`class\` is merged into the root over the theme's classes, so a conflicting Tailwind class wins. \`ui\` takes extra classes per part, such as \`:ui="{ label: 'font-medium' }"\`; each component lists its parts.
- \`color\` picks an accent family: ${ACCENT_FAMILIES.map(family => `\`${family}\``).join(', ')}. Primary is the text colour by default (near black in light, near white in dark) unless the app sets a brand colour.
- Sizes are \`xs\` to \`xl\` where a component has them. A number for a length is in px and is written in \`rem\`.
- Defaults for any component come from the config: \`defaults: { MButton: { size: 'sm' } }\`, or \`<MProvider :defaults>\` for a part of the page.
- \`disableAnimation\` turns motion off for one component; the provider and the visitor's reduced-motion setting do it for all.
- Overlays (menus, dialogs, drawers, popovers) render in a portal and manage focus; \`v-model:open\` controls them.
- Everything renders on the server: nothing reads \`window\` while rendering, and the colour scheme is set before the page paints.

## Colours and themes

- Two themes, \`material\` and \`normal\`, share the colour roles and differ in shape, motion and type. Light and dark are both in every token (\`light-dark()\`), so never write a \`dark:\` variant.
- Use the roles as Tailwind colours, never literal colours: \`bg-background\` (the page), \`bg-surface\` (cards), \`bg-surface-bright\` (what floats), \`text-on-surface\`, \`text-on-surface-variant\` (quiet text), \`text-muted\`, \`border-outline-variant\` (lines), \`bg-app\` and \`bg-pane\` (a layout's window and content).
- Surface roles: ${SURFACE_ROLES.map(role => `\`${role}\``).join(', ')}. Each accent family has \`x\`, \`on-x\`, \`x-container\` and \`on-x-container\`.
- A brand colour (\`color: '#0b57d0'\` in the module or plugin options) changes the primary family only. \`useColorScheme()\` reads and sets light, dark or auto.
- Charts have their own series colours, \`chart-1\` to \`chart-8\`.`

function full(groups: ReturnType<typeof pagesOf>, meta: Record<string, ComponentMeta>): string {
  const documented = new Set(groups.flatMap(group => group.pages.flatMap(page => page.components)))
  const rest = COMPONENTS.map(name => `M${name}`).filter(name => !documented.has(name) && meta[name])
  const out = [
    `# ${PACKAGE_NAME}`,
    '',
    `> ${SUMMARY}`,
    '',
    `This is the whole reference: setup, conventions, and every component with its props, slots, events and parts. Generated from the code; source at ${repository}.`,
    '',
    setup(),
    '',
    CONVENTIONS,
    '',
    '## Composables',
    '',
    ...COMPOSABLES.map(name => `- \`${name}\``),
  ]
  for (const group of groups) {
    out.push('', `## ${group.title}`)
    for (const page of group.pages) {
      out.push('', `### ${page.title}`, '', page.description)
      for (const name of page.components) {
        if (meta[name])
          out.push('', api(meta[name]))
      }
    }
  }
  if (rest.length) {
    out.push('', '## Other components', '')
    for (const name of rest)
      out.push('', api(meta[name]!))
  }
  return `${out.join('\n')}\n`
}

function index(groups: ReturnType<typeof pagesOf>): string {
  const out = [
    `# ${PACKAGE_NAME}`,
    '',
    `> ${SUMMARY}`,
    '',
    'Components are `M` + their name and are auto-imported in Nuxt. Style with the colour roles as Tailwind classes (`bg-surface`, `text-on-surface-variant`, `border-outline-variant`), never literal colours or `dark:`. `llms-full.txt` has the setup and every prop, slot and event.',
    '',
    '## Docs',
    '',
    `- [Full reference](${source('llms-full.txt')}): setup, conventions and the API of every component`,
    `- [Project definition](${source('project.md')}): architecture, decisions and roadmap`,
  ]
  for (const group of groups) {
    out.push('', `## ${group.title}`, '')
    for (const page of group.pages)
      out.push(`- [${page.title}](${source(page.path)}): ${page.description} ${page.components.map(name => `\`${name}\``).join(', ')}`)
  }
  return `${out.join('\n')}\n`
}

const groups = pagesOf()
const meta = collect()
const files = {
  'llms.txt': index(groups),
  'llms-full.txt': full(groups, meta),
}
const check = process.argv.includes('--check')
let stale = false
for (const [name, content] of Object.entries(files)) {
  const path = join(root, name)
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      console.error(`${name} is out of date: run \`pnpm gen:llms\`.`)
      stale = true
    }
  }
  else {
    writeFileSync(path, content)
    console.log(`wrote ${name} (${(content.length / 1024).toFixed(0)} KB)`)
  }
}
if (stale)
  process.exit(1)
