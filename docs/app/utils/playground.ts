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

/** The template that produces the playground's current state. */
export function generateCode(
  tag: string,
  props: PropMeta[],
  values: Record<string, unknown>,
  slots: Record<string, string>,
): string {
  const attributes = props.flatMap(prop => attribute(prop, values[prop.name]) ?? [])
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
