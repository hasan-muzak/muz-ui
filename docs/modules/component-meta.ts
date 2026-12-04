import type { ComponentMeta, Control, Option, PropMeta } from '../shared/meta'
import { readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { addTypeTemplate, addVitePlugin, defineNuxtModule } from '@nuxt/kit'
import { createChecker } from 'vue-component-meta'
import { ENTRY_COMPONENTS, PACKAGE_NAME } from '../../packages/ui/src/build/manifest'

/**
 * Reads props, slots, events and `ui` parts of every library component from
 * its TypeScript source and exposes them as `virtual:muz-docs-meta`.
 * The API tables and the playground controls are generated from this, so the
 * docs cannot drift from the code.
 */
const VIRTUAL = 'virtual:muz-docs-meta'
const RESOLVED = `\0${VIRTUAL}`

const packageRoot = fileURLToPath(new URL('../../packages/ui', import.meta.url))
const runtimeRoot = join(packageRoot, 'src/runtime')
const componentsRoot = join(runtimeRoot, 'components')

type Schema = string | { kind: string, type?: string, schema?: unknown }

function members(schema: Schema): Schema[] {
  if (typeof schema === 'string')
    return [schema]
  if (schema.kind === 'enum' && Array.isArray(schema.schema))
    return (schema.schema as Schema[]).filter(member => member !== 'undefined')
  return [schema]
}

const isLiteral = (member: Schema): member is string => typeof member === 'string' && /^(?:".*"|-?\d+(?:\.\d+)?)$/.test(member)
const valueOf = (literal: string): Option => JSON.parse(literal) as Option

/** TypeScript does not keep the order a union was written in; put size scales back in order. */
const SIZE_SCALE = [
  'none',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  'full',
]
function ordered(literals: string[]): Option[] {
  const values = literals.map(valueOf)
  if (values.every(value => typeof value === 'number'))
    return values.sort((a, b) => a - b)
  return values.every(value => SIZE_SCALE.includes(String(value)))
    ? values.sort((a, b) => SIZE_SCALE.indexOf(String(a)) - SIZE_SCALE.indexOf(String(b)))
    : values
}

/** `unset`: the component tells "not given" from `false`, with `undefined` as the default in `withDefaults`. */
function controlFor(schema: Schema, unset: boolean): Control {
  const all = members(schema)
  const names = all.filter((member): member is string => typeof member === 'string')
  const literals = names.filter(isLiteral)
  if (names.includes('true') && names.includes('false')) {
    if (unset) {
      return {
        kind: 'select',
        options: [
          true,
          false,
          ...ordered(literals),
        ],
      }
    }
    return literals.length > 0
      ? {
          kind: 'select',
          options: [
            true,
            ...ordered(literals),
          ],
        }
      : { kind: 'boolean' }
  }
  if (all.length > 0 && all.every(isLiteral)) {
    return {
      kind: 'select',
      options: ordered(literals),
    }
  }
  if (names.includes('string')) {
    return names.includes('number')
      ? { kind: 'text', numeric: true }
      : { kind: 'text' }
  }
  if (names.includes('number')) {
    // Names, or any number: the names say more.
    return literals.length > 0
      ? {
          kind: 'select',
          options: ordered(literals),
        }
      : { kind: 'number' }
  }
  return { kind: 'none' }
}

/** `ButtonVariant | undefined` → `'filled' | 'tonal' | …`; other types are kept as written. */
function displayType(type: string, schema: Schema): string {
  const all = members(schema)
  if (all.length > 0 && all.every(isLiteral)) {
    return ordered(all as string[]).map(value => typeof value === 'string'
      ? `'${value}'`
      : value).join(' | ')
  }
  return type.replace(/ \| undefined$/, '').replace(/"/g, '\'')
}

function partsOf(schema: Schema): string[] {
  const object = members(schema).find(member => typeof member !== 'string' && member.kind === 'object')
  return object && typeof object !== 'string' && object.schema
    ? Object.keys(object.schema as object)
    : []
}

function collect(): Record<string, ComponentMeta> {
  const checker = createChecker(join(packageRoot, 'tsconfig.json'), { forceUseTs: true, schema: true })
  const result: Record<string, ComponentMeta> = {}
  for (const dir of readdirSync(componentsRoot, { withFileTypes: true })) {
    if (!dir.isDirectory())
      continue
    for (const file of readdirSync(join(componentsRoot, dir.name))) {
      if (!file.endsWith('.vue'))
        continue
      const path = join(componentsRoot, dir.name, file)
      const meta = checker.getComponentMeta(path)
      const own = meta.props.filter(prop => !prop.global)
      const props: PropMeta[] = own.map((prop) => {
        const unset = prop.default === 'undefined'
        const value = unset
          ? undefined
          : prop.default
        return {
          name: prop.name,
          type: displayType(prop.type, prop.schema as Schema),
          required: prop.required,
          default: (value ?? prop.tags.find(tag => tag.name === 'default')?.text)?.replace(/"/g, '\''),
          description: prop.description,
          control: controlFor(prop.schema as Schema, unset),
        }
      })
      // Inherited props come last; these belong with the corners.
      const inherited = ['elevation', 'bordered'].flatMap(name => props.filter(prop => prop.name === name))
      if (inherited.length > 0) {
        for (const prop of inherited)
          props.splice(props.indexOf(prop), 1)
        props.splice(props.findIndex(prop => prop.name === 'radius') + 1, 0, ...inherited)
      }
      const ui = own.find(prop => prop.name === 'ui')
      result[`M${file.slice(0, -4)}`] = {
        name: `M${file.slice(0, -4)}`,
        file: relative(runtimeRoot, path),
        from: ENTRY_COMPONENTS[file.slice(0, -4)] ?? PACKAGE_NAME,
        props,
        slots: meta.slots.map(slot => ({ name: slot.name, description: slot.description })),
        events: meta.events.map(event => ({ name: event.name, type: event.type, description: event.description })),
        parts: ui
          ? partsOf(ui.schema as Schema)
          : [],
      }
    }
  }
  return result
}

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
