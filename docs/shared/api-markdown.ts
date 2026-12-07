import type { ComponentMeta } from './meta'

/** A table cell: one line, with pipes escaped. */
const cell = (text: string | undefined): string => (text ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim()

/**
 * The API of one component in Markdown: import, source, props, slots, events and `ui` parts.
 * `heading` is the level of its title; `source` turns a repository path into a link.
 */
export function apiMarkdown(meta: ComponentMeta, options: { heading: number, source: (path: string) => string }): string {
  const out = [
    `${'#'.repeat(options.heading)} ${meta.name}`,
    '',
    '```ts',
    `import { ${meta.name} } from '${meta.from}'`,
    '```',
    '',
    `Source: ${options.source(`packages/ui/src/runtime/${meta.file}`)}`,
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
