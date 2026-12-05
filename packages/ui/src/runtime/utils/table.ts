import type { TableColumn, TableKey, TableRow, TableSort } from '../components/table/table'

/** The value of a column in a row: a field, a path with dots, or what a function says. */
export function cellValue<T extends TableRow>(row: T, column: Pick<TableColumn<T>, 'key' | 'field'>): unknown {
  const field = column.field ?? column.key
  if (typeof field === 'function')
    return field(row)
  if (field in row)
    return row[field]
  let value: unknown = row
  for (const step of field.split('.')) {
    if (value === null || typeof value !== 'object')
      return undefined
    value = (value as Record<string, unknown>)[step]
  }
  return value
}

/** What tells a row apart. Its place when it has nothing, which only holds while nothing moves. */
export function rowKeyOf<T extends TableRow>(row: T, index: number, rowKey: string | ((row: T) => TableKey)): TableKey {
  const key = typeof rowKey === 'function'
    ? rowKey(row)
    : row[rowKey]
  return typeof key === 'string' || typeof key === 'number'
    ? key
    : index
}

const isEmpty = (value: unknown): boolean => value === null || value === undefined || value === '' || (typeof value === 'number' && Number.isNaN(value))

/**
 * Two values in the order of the language: numbers by size, `2` before `10` in text,
 * capitals and accents alike. Values that are not there are last, also when sorted down.
 */
export function compareValues(a: unknown, b: unknown, collator: Intl.Collator): number {
  if (isEmpty(a) || isEmpty(b))
    return Number(isEmpty(a)) - Number(isEmpty(b))
  if (a instanceof Date && b instanceof Date)
    return a.getTime() - b.getTime()
  if (typeof a === 'number' && typeof b === 'number')
    return a - b
  if (typeof a === 'boolean' && typeof b === 'boolean')
    return Number(a) - Number(b)
  return collator.compare(String(a), String(b))
}

/** The rows in the order of `sort`, the first column first. Equal rows keep theirs. */
export function sortRows<T extends TableRow>(rows: T[], sort: TableSort[], columns: TableColumn<T>[], locale: string): T[] {
  const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' })
  const by = sort.flatMap((entry) => {
    const column = columns.find(column => column.key === entry.key)
    if (!column)
      return []
    const sign = entry.direction === 'desc'
      ? -1
      : 1
    const compare = typeof column.sortable === 'function'
      ? column.sortable
      : undefined
    return [
      { column, sign, compare },
    ]
  })
  if (!by.length)
    return rows
  // Read once, not in every comparison.
  const values = new Map(rows.map(row => [
    row,
    by.map(({ column }) => cellValue(row, column)),
  ]))
  return [...rows].sort((a, b) => {
    for (const [index, { sign, compare }] of by.entries()) {
      if (compare) {
        const result = compare(a, b) * sign
        if (result)
          return result
        continue
      }
      const first = values.get(a)![index]
      const second = values.get(b)![index]
      // Empty values are last in both directions.
      const result = isEmpty(first) || isEmpty(second)
        ? compareValues(first, second, collator)
        : compareValues(first, second, collator) * sign
      if (result)
        return result
    }
    return 0
  })
}

/** The next sort after a click on a header: up, down and then none, unless it must be sorted. */
export function nextSort(sort: TableSort[], key: string, { multi = false, must = false } = {}): TableSort[] {
  const current = sort.find(entry => entry.key === key)
  const next: TableSort | undefined = !current
    ? { key, direction: 'asc' }
    : current.direction === 'asc'
      ? { key, direction: 'desc' }
      : must
        ? { key, direction: 'asc' }
        : undefined
  if (!multi) {
    return next
      ? [next]
      : []
  }
  const others = sort.filter(entry => entry.key !== key)
  if (!next)
    return others
  // A new column is sorted after the others; one that changes direction keeps its place.
  return current
    ? sort.map(entry => entry.key === key
        ? next
        : entry)
    : [...others, next]
}

/** Columns in the order someone gave them, with those that are not in it where they were. */
export function orderColumns<C extends { key: string }>(columns: C[], order: string[] | undefined): C[] {
  if (!order?.length)
    return columns
  const place = new Map(order.map((key, index) => [key, index]))
  const known = columns.filter(column => place.has(column.key)).sort((a, b) => place.get(a.key)! - place.get(b.key)!)
  // Those the order does not know keep their place among the others.
  let next = 0
  return columns.map(column => place.has(column.key)
    ? known[next++]!
    : column)
}

/** `order` after a column is moved to the place of another. */
export function moveColumn(keys: string[], from: string, to: number): string[] {
  const rest = keys.filter(key => key !== from)
  const at = Math.max(0, Math.min(to, rest.length))
  return [
    ...rest.slice(0, at),
    from,
    ...rest.slice(at),
  ]
}
