import type { PropMeta } from '~~/shared/meta'

export const kebab = (name: string): string => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)

/** `'filled'` → `filled`, `true` → true, `400` → 400. */
export function parseDefault(raw: string | undefined): unknown {
  if (raw === undefined)
    return undefined
  if (raw === 'true' || raw === 'false')
    return raw === 'true'
  if (/^'.*'$/.test(raw))
    return raw.slice(1, -1)
  const number = Number(raw)
  return Number.isNaN(number)
    ? undefined
    : number
}

/** `[{ value: 'a' }]` as it is written inside a double-quoted attribute. */
function literal(value: unknown): string {
  if (typeof value === 'string')
    return `'${value.replace(/'/g, '\\\'').replace(/"/g, '&quot;')}'`
  if (Array.isArray(value))
    return `[${value.map(literal).join(', ')}]`
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype)
    return `{ ${Object.entries(value).map(([key, entry]) => `${key}: ${literal(entry)}`).join(', ')} }`
  return String(value)
}

/** One attribute as it would be written in a template, or nothing when it equals the default. */
export function attribute(prop: PropMeta, value: unknown): string | undefined {
  if (value === undefined || value === null || value === '')
    return undefined
  if (value === parseDefault(prop.default))
    return undefined
  // An unchecked boolean without a default is the same as leaving it out.
  if (value === false && prop.default === undefined && prop.control.kind === 'boolean')
    return undefined
  const name = kebab(prop.name)
  if (typeof value === 'boolean') {
    return value
      ? name
      : `:${name}="false"`
  }
  if (typeof value === 'number')
    return `:${name}="${value}"`
  if (typeof value === 'function')
    return `:${name}="${prop.name}"`
  if (typeof value === 'object') {
    const written = literal(value)
    // Nobody reads or copies a map of the world: it is named, as a function is.
    return written.length > 2000
      ? `:${name}="${prop.name}"`
      : `:${name}="${written}"`
  }
  return `${name}="${String(value).replace(/"/g, '&quot;')}"`
}

const indent = (text: string, by: string): string => text.split('\n').map(line => by + line).join('\n')

/**
 * The template that produces the playground's current state. `extra` attributes come first, as
 * written: the `v-model` of a script.
 */
export function generateCode(
  tag: string,
  props: PropMeta[],
  values: Record<string, unknown>,
  slots: Record<string, string>,
  extra: string[] = [],
): string {
  const attributes = [
    ...extra,
    ...props.flatMap(prop => attribute(prop, values[prop.name]) ?? []),
  ]
  const inline = [tag, ...attributes].join(' ')
  const open = inline.length <= 72
    ? `<${inline}`
    : `<${tag}\n${attributes.map(text => `  ${text}`).join('\n')}\n`

  const filled = Object.entries(slots).filter(([, content]) => content.trim() !== '')
  if (filled.length === 0) {
    return `${open}${open.endsWith('\n')
      ? ''
      : ' '}/>`
  }

  const [first] = filled
  if (filled.length === 1 && first![0] === 'default' && !first![1].includes('\n') && inline.length + first![1].length <= 64)
    return `${open}>${first![1].trim()}</${tag}>`

  const body = filled.map(([name, content]) => name === 'default'
    ? indent(content.trim(), '  ')
    : `  <template #${name}>\n${indent(content.trim(), '    ')}\n  </template>`)
  return `${open}>\n${body.join('\n')}\n</${tag}>`
}

/**
 * What is passed to a component for the values of its controls: unset fields dropped, and digits
 * turned into numbers where the prop takes both.
 */
export function resolveProps(props: PropMeta[], values: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(props.flatMap((prop) => {
    const value = values[prop.name]
    // An unchecked boolean without a default means "not set", so it can inherit.
    if (value === undefined || value === '' || (value === false && prop.default === undefined && prop.control.kind === 'boolean'))
      return []
    const numeric = prop.control.kind === 'text' && prop.control.numeric && /^-?\d+(?:\.\d+)?$/.test(String(value))
    return [
      [
        prop.name,
        numeric
          ? Number(value)
          : value,
      ],
    ]
  }))
}

/** Two control values are the same: compared by their JSON, so equal lists are equal. */
export function sameValue(a: unknown, b: unknown): boolean {
  if (a === b)
    return true
  if (typeof a === 'function' || typeof b === 'function')
    return false
  try {
    return JSON.stringify(a) === JSON.stringify(b)
  }
  catch {
    return false
  }
}

/** `{ a: 'x' }` as it is written in a script. */
export function jsLiteral(value: unknown, depth = 0): string {
  if (value === undefined)
    return 'undefined'
  if (typeof value === 'string')
    return `'${value.replace(/\\/g, '\\\\').replace(/'/g, '\\\'').replace(/\n/g, '\\n')}'`
  if (typeof value === 'function')
    return '() => {}'
  if (Array.isArray(value))
    return `[${value.map(item => jsLiteral(item, depth + 1)).join(', ')}]`
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).map(([key, entry]) => `${/^[a-z_$][\w$]*$/i.test(key)
      ? key
      : `'${key}'`}: ${jsLiteral(entry, depth + 1)}`)
    return entries.length
      ? `{ ${entries.join(', ')} }`
      : '{}'
  }
  return String(value)
}

/** A prop that has an `update:` event, so it is bound with `v-model` in a script. */
export function modelProps(props: PropMeta[], events: { name: string }[]): PropMeta[] {
  const updated = new Set(events.filter(event => event.name.startsWith('update:')).map(event => event.name.slice(7)))
  return props.filter(prop => updated.has(prop.name))
}

/**
 * A whole single-file component for the playground's state: the props that have an `update:`
 * event are refs bound with `v-model`, so the component works when pasted into an app.
 */
export function generateSfc(options: {
  tag: string
  from: string
  props: PropMeta[]
  events: { name: string }[]
  values: Record<string, unknown>
  slots: Record<string, string>
  wrap?: string
}): string {
  const models = modelProps(options.props, options.events)
  const plain = options.props.filter(prop => !models.includes(prop))
  const refs = models.map((prop) => {
    const value = options.values[prop.name]
    return `const ${prop.name} = ref(${value === undefined
      ? ''
      : jsLiteral(value)})`
  })
  const bindings = models.map(prop => prop.name === 'modelValue'
    ? 'v-model="modelValue"'
    : `v-model:${kebab(prop.name)}="${prop.name}"`)
  let template = generateCode(options.tag, plain, options.values, options.slots, bindings)
  if (options.wrap)
    template = `<${options.wrap}>\n${indent(template, '  ')}\n</${options.wrap}>`
  const tags = [
    ...new Set([options.tag, options.wrap].filter(Boolean)),
  ].sort()
  const imports = [
    ...refs.length
      ? [`import { ref } from 'vue'`]
      : [],
    `import { ${tags.join(', ')} } from '${options.from}'`,
  ]
  const script = [
    ...imports,
    ...refs.length
      ? ['', ...refs]
      : [],
  ].join('\n')
  return `<script setup lang="ts">\n${script}\n</script>\n\n<template>\n${indent(template, '  ')}\n</template>\n`
}

/** The state a shared playground link carries: the component, and what differs from the start. */
export interface SharedState {
  c: string
  p?: Record<string, unknown>
  s?: Record<string, string>
}

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes)
    binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(text: string): string {
  const base64 = text.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4))
  return new TextDecoder().decode(Uint8Array.from(binary, char => char.charCodeAt(0)))
}

/** The `?pg=` value of a link to this playground state. */
export function encodeState(state: SharedState): string {
  return toBase64Url(JSON.stringify(state))
}

/** A `?pg=` value back to its state, or `undefined` when it is not one. */
export function decodeState(value: unknown): SharedState | undefined {
  if (typeof value !== 'string' || value === '')
    return undefined
  try {
    const state = JSON.parse(fromBase64Url(value)) as SharedState
    return state && typeof state === 'object' && typeof state.c === 'string'
      ? state
      : undefined
  }
  catch {
    return undefined
  }
}

/** What an event was emitted with, short enough to read in a log line. */
export function describePayload(args: unknown[], limit = 400): string {
  const seen = new WeakSet<object>()
  const replacer = (_key: string, value: unknown): unknown => {
    if (typeof value === 'function')
      return 'ƒ'
    if (typeof Event !== 'undefined' && value instanceof Event)
      return `${value.constructor.name} { type: '${value.type}' }`
    if (typeof Element !== 'undefined' && value instanceof Element)
      return `<${value.tagName.toLowerCase()}>`
    if (value instanceof Date)
      return value.toISOString()
    if (value && typeof value === 'object') {
      if (seen.has(value))
        return '[circular]'
      seen.add(value)
    }
    return value
  }
  const text = args.length === 0
    ? ''
    : args.map((arg) => {
        try {
          return JSON.stringify(arg, replacer) ?? String(arg)
        }
        catch {
          return String(arg)
        }
      }).join(', ')
  return text.length > limit
    ? `${text.slice(0, limit)}…`
    : text
}

/** Groups of controls in the panel, in the order they are shown. */
export const FIELD_GROUPS = [
  {
    key: 'choices',
    title: 'Appearance',
    kinds: ['select', 'choice'],
  },
  {
    key: 'values',
    title: 'Content and values',
    kinds: ['text', 'number'],
  },
  {
    key: 'toggles',
    title: 'Toggles',
    kinds: ['boolean'],
  },
] as const

/** The props of each group whose name, type or description matches `filter`. */
export function groupFields(fields: PropMeta[], filter = ''): Array<{ key: string, title: string, fields: PropMeta[] }> {
  const query = filter.trim().toLowerCase()
  const matches = (prop: PropMeta): boolean => !query
    || prop.name.toLowerCase().includes(query)
    || kebab(prop.name).includes(query)
    || prop.description.toLowerCase().includes(query)
  return FIELD_GROUPS.map(group => ({
    key: group.key,
    title: group.title,
    fields: fields.filter(prop => (group.kinds as readonly string[]).includes(prop.control.kind) && matches(prop)),
  })).filter(group => group.fields.length > 0)
}

/** One emitted event in the playground's log: when, which, and with what. */
export interface LoggedEvent {
  id: number
  name: string
  payload: string
  /** `14:03:07.412` */
  time: string
}

/** `14:03:07.412` */
export function clockTime(date: Date): string {
  const pad = (value: number, length = 2): string => String(value).padStart(length, '0')
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`
}
