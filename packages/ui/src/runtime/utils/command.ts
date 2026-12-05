import type { CommandGroup, CommandItem, CommandValue } from '../components/command-center/command-center'
import { createRank, fold } from './search'

/** A row: something to choose, or the last of a cut group, which opens all of it. */
export type CommandEntry
  = | { type: 'item', key: string, item: CommandItem, path: string[] }
    | { type: 'more', key: string, group: CommandGroup, count: number }

export interface CommandSection {
  key: string
  label?: string
  layout: 'list' | 'tiles'
  entries: CommandEntry[]
}

/** What a group is called among the filters. */
export const filterOf = (group: CommandGroup): CommandValue | undefined => group.value ?? group.label

/** The groups of an item's page: its groups, or its items as one. */
export function pageGroups(item: Pick<CommandItem, 'items' | 'groups'>): CommandGroup[] {
  return [
    ...item.groups ?? [],
    ...item.items?.length
      ? [
          { items: item.items },
        ]
      : [],
  ]
}

/** Everything inside an item's page, with the names of the pages on the way. */
function* descendants(item: CommandItem, path: string[]): Generator<{ item: CommandItem, path: string[] }> {
  for (const group of pageGroups(item)) {
    for (const child of group.items) {
      yield { item: child, path }
      yield* descendants(child, [...path, child.label])
    }
  }
}

export interface CommandQuery {
  search: string
  /** The filter chosen; `null` for every group. */
  scope: CommandValue | null
  /** The app has found them already. */
  ignoreFilter?: boolean
}

/**
 * The groups as they are shown: those in the filter, and what fits what was typed, best
 * first, also from inside the pages of their items. A group longer than its `max` ends with
 * a row that opens all of it; not in a filter, which has room for all.
 */
export function commandSections(groups: CommandGroup[], query: CommandQuery): CommandSection[] {
  const typed = query.search.trim() !== ''
  const searching = typed && !query.ignoreFilter
  const rank = createRank(query.search)
  const sections: CommandSection[] = []
  groups.forEach((group, index) => {
    if ((typed && group.idle) || (query.scope !== null && filterOf(group) !== query.scope))
      return
    const key = `${index}`
    let found: { item: CommandItem, path: string[] }[]
    if (searching) {
      const ranked: { item: CommandItem, path: string[], rank: number }[] = []
      for (const item of group.items) {
        for (const each of [
          { item, path: [] as string[] },
          ...descendants(item, [item.label]),
        ]) {
          const at = rank({
            label: fold(each.item.label),
            rest: fold([
              each.item.description,
              ...each.item.keywords ?? [],
              ...each.path,
            ].join(' ')),
          })
          if (at !== undefined)
            ranked.push({ ...each, rank: at + (each.path.length ? 0.5 : 0) })
        }
      }
      found = ranked.sort((a, b) => a.rank - b.rank)
    }
    else {
      found = group.items.map(item => ({ item, path: [] }))
    }
    if (!found.length)
      return
    const max = query.scope === null
      ? group.max
      : undefined
    const cut = max !== undefined && found.length > max
    const entries: CommandEntry[] = (cut
      ? found.slice(0, max)
      : found).map(({ item, path }, row) => ({
      type: 'item',
      key: `${key}-${row}-${item.value ?? item.label}`,
      item,
      path,
    }))
    if (cut) {
      entries.push({
        type: 'more',
        key: `${key}-more`,
        group,
        count: found.length,
      })
    }
    sections.push({
      key,
      label: group.label,
      layout: group.layout ?? 'list',
      entries,
    })
  })
  return sections
}

/** How many fit what was typed in each group, for its filter. */
export function commandCounts(groups: CommandGroup[], search: string): Map<CommandValue, number> {
  const counts = new Map<CommandValue, number>()
  for (const group of groups) {
    const value = filterOf(group)
    if (value === undefined)
      continue
    const [section] = commandSections([
      { ...group, max: undefined },
    ], { search, scope: null })
    counts.set(value, (counts.get(value) ?? 0) + (section?.entries.length ?? 0))
  }
  return counts
}
