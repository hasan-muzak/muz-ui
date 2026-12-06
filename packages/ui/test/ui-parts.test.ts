import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * `ui` reaches every element (project.md §5.9, rule 3): every slot of a recipe is a key of the
 * component's `*Slots` type, in both themes. The types are read from the source, with the keys
 * that `PrefixedSlots<'rail', …>` adds counted as the prefix itself (the child's root).
 */

const COMPONENTS = join(__dirname, '../src/runtime/components')

/**
 * Components not yet brought to the rule. Remove a name once it passes; the test then checks it.
 * Its own entry is checked too, so a name that passes and stays here fails the test.
 */
const TODO = new Set<string>([
  'accordion',
  'alert',
  'app-bar',
  'app-layout',
  'auth',
  'bar-list',
  'breadcrumb',
  'button',
  'calendar',
  'card',
  'chart',
  'chart-card',
  'chip',
  'choice',
  'clock',
  'code-block',
  'cohort-table',
  'command-center',
  'copy-button',
  'date-field',
  'description-list',
  'dialog',
  'divider',
  'drawer',
  'empty-state',
  'fab',
  'field',
  'file-field',
  'file-icon',
  'file-upload',
  'filters',
  'form',
  'highlight',
  'histogram',
  'kbd',
  'log-viewer',
  'metric',
  'notifications',
  'otp-field',
  'page-header',
  'pagination',
  'popover',
  'progress-bar',
  'progress-circle',
  'select',
  'skeleton',
  'slider',
  'snackbar',
  'stepper',
  'table',
  'tabs',
  'tag',
  'timeline',
  'tooltip',
])

/**
 * Recipes whose slots belong to more than one type, or to a type of another name. Each slot
 * name maps to the type that has it, under the key it has there.
 */
const SPECIAL: Record<string, (slot: string) => { type: string, key: string }> = {
  // One recipe draws the list, its groups and its rows.
  listMaterial: slot => slot === 'root'
    ? { type: 'ListSlots', key: 'root' }
    : slot.startsWith('group')
      // The heading of a `collapsible` group is its label too.
      ? {
          type: 'ListGroupSlots',
          key: slot === 'group'
            ? 'root'
            : slot === 'groupToggle'
              ? 'label'
              : lower(slot.slice(5)),
        }
      : { type: 'ListItemSlots', key: slot },
}
SPECIAL.listNormal = SPECIAL.listMaterial!

function lower(name: string): string {
  return name[0]!.toLowerCase() + name.slice(1)
}

/** The source of every `.ts` file of the components, to find types wherever they are. */
const sources = readdirSync(COMPONENTS).flatMap(dir => readdirSync(join(COMPONENTS, dir))
  .filter(file => file.endsWith('.ts'))
  .map(file => readFileSync(join(COMPONENTS, dir, file), 'utf8')))

/** The keys of a `*Slots` type: its own, and the prefixes of the `PrefixedSlots` it adds. */
function keysOf(type: string): Set<string> | undefined {
  for (const source of sources) {
    const start = source.search(new RegExp(`export (?:interface|type) ${type}\\b`))
    if (start < 0)
      continue
    // Up to the blank line after it.
    const rest = source.slice(start)
    const end = rest.indexOf('\n\n')
    const body = end < 0
      ? rest
      : rest.slice(0, end)
    const keys = new Set<string>()
    for (const match of body.matchAll(/^ {2}(\w+)\?:/gm))
      keys.add(match[1]!)
    for (const match of body.matchAll(/PrefixedSlots<'(\w+)'/g))
      keys.add(match[1]!)
    return keys
  }
  return undefined
}

/** The slot names of every recipe in a theme file, by export name. */
function recipesOf(source: string): Map<string, string[]> {
  const out = new Map<string, string[]>()
  for (const match of source.matchAll(/export const (\w+) = tv\(\{\n {2}slots: \{\n([\s\S]*?)\n {2}\},/g)) {
    out.set(match[1]!, [
      ...match[2]!.matchAll(/^ {4}(\w+):/gm),
    ].map(slot => slot[1]!))
  }
  return out
}

const dirs = readdirSync(COMPONENTS).filter(dir => readdirSync(join(COMPONENTS, dir)).some(file => file.endsWith('.material.ts')))

describe('ui reaches every part', () => {
  it('lists only components that exist in its to-do list', () => {
    expect([...TODO].filter(dir => !dirs.includes(dir))).toEqual([])
  })

  for (const dir of dirs) {
    it.skipIf(TODO.has(dir))(`${dir}: every slot of both recipes is a key of its ui`, () => {
      const missing: string[] = []
      for (const theme of ['material', 'normal']) {
        const files = readdirSync(join(COMPONENTS, dir)).filter(file => file.endsWith(`.${theme}.ts`))
        for (const file of files) {
          for (const [recipe, slots] of recipesOf(readFileSync(join(COMPONENTS, dir, file), 'utf8'))) {
            for (const slot of slots) {
              const { type, key } = SPECIAL[recipe]?.(slot)
                ?? { type: `${recipe[0]!.toUpperCase()}${recipe.slice(1).replace(/(Material|Normal)$/, '')}Slots`, key: slot }
              if (!keysOf(type)?.has(key))
                missing.push(`${file} ${recipe}.${slot} → ${type}.${key}`)
            }
          }
        }
      }
      expect(missing).toEqual([])
    })
  }

  /**
   * Components with nothing to pass on: they draw nothing of their own, or their only part is
   * the root, which the parent's part reaches as their `class` (`MIcon`, `MRipple`).
   */
  const NO_PARTS = new Set([
    'MProvider',
    'MPortal',
    'Portal',
    'MTabPanel',
    'MIcon',
    'MRipple',
  ])

  function vueFiles(dir: string): Array<{ file: string, source: string }> {
    return readdirSync(join(COMPONENTS, dir))
      .filter(file => file.endsWith('.vue'))
      .map(file => ({
        file,
        source: readFileSync(join(COMPONENTS, dir, file), 'utf8'),
      }))
  }
  function templateOf(source: string): string {
    const start = source.indexOf('<template>')
    return start < 0
      ? ''
      : source.slice(start)
  }

  for (const dir of dirs) {
    it.skipIf(TODO.has(dir))(`${dir}: no class in a template that ui cannot reach`, () => {
      const found: string[] = []
      for (const { file, source } of vueFiles(dir)) {
        for (const match of templateOf(source).matchAll(/\sclass="([^"]*)"/g)) {
          if (match[1] !== 'sr-only')
            found.push(`${file}: class="${match[1]}"`)
        }
      }
      expect(found).toEqual([])
    })

    it.skipIf(TODO.has(dir))(`${dir}: every component in its template gets its ui`, () => {
      const found: string[] = []
      for (const { file, source } of vueFiles(dir)) {
        for (const match of templateOf(source).matchAll(/<(M[A-Z]\w*|Account)\b([^>]*?)\/?>/g)) {
          if (!NO_PARTS.has(match[1]!) && !/(?:^|\s):ui="/.test(match[2]!))
            found.push(`${file}: <${match[1]}>`)
        }
      }
      expect(found).toEqual([])
    })
  }
})
