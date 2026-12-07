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
const TODO = new Set<string>([])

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

/** `UI_PARTS_ONLY=table,tabs` checks these even while they are on the to-do list. */
for (const dir of process.env.UI_PARTS_ONLY?.split(',') ?? [])
  TODO.delete(dir.trim())

const dirs = readdirSync(COMPONENTS).filter(dir => readdirSync(join(COMPONENTS, dir)).some(file => file.endsWith('.material.ts')))
/** Every component folder, also one that draws with another's recipe (the scatter chart uses the chart's). The provider draws a `contents` box, nothing to style. */
const vueDirs = readdirSync(COMPONENTS).filter(dir => dir !== 'provider' && readdirSync(join(COMPONENTS, dir)).some(file => file.endsWith('.vue')))

describe('ui reaches every part', () => {
  it.skipIf(!!process.env.UI_PARTS_ONLY)('lists only components that exist in its to-do list', () => {
    expect([...TODO].filter(dir => !dirs.includes(dir))).toEqual([])
  })

  for (const dir of dirs) {
    it.skipIf(TODO.has(dir))(`${dir}: every slot of both recipes is a key of its ui`, () => {
      const missing: string[] = []
      for (const theme of ['material', 'normal', 'fab']) {
        const files = readdirSync(join(COMPONENTS, dir)).filter(file => file.endsWith(`.${theme}.ts`))
        for (const file of files) {
          for (const [recipe, slots] of recipesOf(readFileSync(join(COMPONENTS, dir, file), 'utf8'))) {
            for (const slot of slots) {
              const { type, key } = SPECIAL[recipe]?.(slot)
                ?? { type: `${recipe[0]!.toUpperCase()}${recipe.slice(1).replace(/(Material|Normal|Fab)$/, '')}Slots`, key: slot }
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
   * the root, which the parent's part reaches as their `class` (`MIcon`).
   */
  const NO_PARTS = new Set([
    'MProvider',
    'MPortal',
    'Portal',
    'MTabPanel',
    'MIcon',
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

  /** The components inside: the public ones and the internal ones with parts of their own. */
  const INNER = /<(M[A-Z]\w*|Account|Spinner|RemoveButton|PickerFooter)\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g
  function withoutUi(file: string, source: string): string[] {
    const found: string[] = []
    // Attributes are read whole, so `=>` or `>` inside one does not end the tag.
    for (const match of templateOf(source).matchAll(INNER)) {
      if (!NO_PARTS.has(match[1]!) && !/(?:^|\s):ui="/.test(match[2]!))
        found.push(`${file}: <${match[1]}>`)
    }
    return found
  }

  it.skipIf(!!process.env.UI_PARTS_ONLY)('internal: every component in a template gets its ui', () => {
    const internal = join(COMPONENTS, '../internal')
    const found = readdirSync(internal)
      .filter(file => file.endsWith('.vue'))
      .flatMap(file => withoutUi(file, readFileSync(join(internal, file), 'utf8')))
    expect(found).toEqual([])
  })

  for (const dir of vueDirs) {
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
      expect(vueFiles(dir).flatMap(({ file, source }) => withoutUi(file, source))).toEqual([])
    })
  }
})

/**
 * A key that starts with a prefix and a capital letter is sent to that child as well, so an own
 * part may not look like one. Listed here: keys that are the child's part on purpose, put on it
 * through the parent's recipe.
 */
const FORWARDED_ON_PURPOSE = new Set([
  'CommandCenterSlots.dialogHeader',
  'CommandCenterSlots.dialogBody',
  'NotificationsSlots.tabsList',
  'NotificationsSlots.tabsActions',
  'NotificationsSlots.popoverBody',
])

describe('ui keys of a component do not reach a child by mistake', () => {
  const files = [
    ...readdirSync(COMPONENTS).flatMap(dir => readdirSync(join(COMPONENTS, dir)).map(file => join(COMPONENTS, dir, file))),
    ...readdirSync(join(COMPONENTS, '../internal')).map(file => join(COMPONENTS, '../internal', file)),
  ].filter(file => file.endsWith('.ts') && !/\.(?:material|normal|fab)\.ts$/.test(file))

  it('no own key starts with one of its prefixes and a capital letter', () => {
    const found: string[] = []
    for (const file of files) {
      const source = readFileSync(file, 'utf8')
      for (const match of source.matchAll(/export (?:type|interface) (\w+Slots)\b([\s\S]*?)(?:\n\n|\nexport )/g)) {
        const [, name, body] = match
        const prefixes = [
          ...body!.matchAll(/PrefixedSlots<'(\w+)'/g),
        ].map(m => m[1]!)
        const own = [
          ...body!.matchAll(/^ {2}(\w+)\?:/gm),
        ].map(m => m[1]!)
        for (const prefix of prefixes) {
          for (const key of [
            ...own,
            ...prefixes,
          ]) {
            if (key !== prefix && key.startsWith(prefix) && /[A-Z]/.test(key[prefix.length] ?? '') && !FORWARDED_ON_PURPOSE.has(`${name}.${key}`))
              found.push(`${name}.${key} → ${prefix}`)
          }
        }
      }
    }
    expect(found).toEqual([])
  })
})
