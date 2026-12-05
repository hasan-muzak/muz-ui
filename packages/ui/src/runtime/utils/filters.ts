import type { AppliedFilter, FilterDefinition, FilterOption, FilterOptionValue, FilterValues, NumberRange } from '../components/filters/filters'
import type { DateRange } from './date'
import { formatDateRange } from './date'

/** The options of a definition as objects. */
export function filterOptions(definition: FilterDefinition): FilterOption[] {
  return (definition.options ?? []).map(option => typeof option === 'object'
    ? option
    : { value: option })
}

function labelOf(definition: FilterDefinition, value: unknown): string {
  const option = filterOptions(definition).find(entry => entry.value === value)
  return option?.label ?? String(value)
}

/** Nothing chosen: no value, an empty list, a range without ends, `false`. */
export function isEmptyFilterValue(value: unknown): boolean {
  if (value === undefined || value === null || value === '' || value === false)
    return true
  if (Array.isArray(value))
    return value.length === 0 || value.every(entry => entry === '' || entry === null || entry === undefined)
  if (typeof value === 'object') {
    const range = value as NumberRange
    return (range.min === null || range.min === undefined) && (range.max === null || range.max === undefined)
  }
  return false
}

/** Two values of a filter are the same. The order of a `multiselect` does not matter. */
export function sameFilterValue(definition: FilterDefinition, a: unknown, b: unknown): boolean {
  if (isEmptyFilterValue(a) && isEmptyFilterValue(b))
    return true
  if (definition.type === 'multiselect' && Array.isArray(a) && Array.isArray(b))
    return a.length === b.length && a.every(entry => b.includes(entry))
  return JSON.stringify(a) === JSON.stringify(b)
}

/** It filters: set, and not at its default. */
export function isFilterActive(definition: FilterDefinition, value: unknown): boolean {
  return !isEmptyFilterValue(value) && !sameFilterValue(definition, value, definition.default)
}

/** Messages and the language of a filter's text. */
export interface FilterTextOptions {
  locale: string
  yesLabel: string
  /** Shown values of a list before `+N`. @default 2 */
  shown?: number
}

const both = (text: string): { text: string, fullText: string } => ({ text, fullText: text })

/** A filter's value as text: shortened for its tag, and in full. */
export function filterText(definition: FilterDefinition, value: unknown, options: FilterTextOptions): { text: string, fullText: string } {
  if (definition.format) {
    const text = definition.format(value)
    return { text, fullText: text }
  }
  switch (definition.type) {
    case 'select':
      return both(labelOf(definition, value))
    case 'multiselect': {
      const labels = (value as FilterOptionValue[]).map(entry => labelOf(definition, entry))
      const shown = options.shown ?? 2
      const rest = labels.length - shown
      return {
        text: rest > 0
          ? `${labels.slice(0, shown).join(', ')} +${rest}`
          : labels.join(', '),
        fullText: labels.join(', '),
      }
    }
    case 'daterange':
      return both(formatDateRange(value as DateRange, options.locale))
    case 'numberrange': {
      const { min, max } = value as NumberRange
      const number = new Intl.NumberFormat(options.locale)
      const say = (n: number): string => `${definition.prefix ?? ''}${number.format(n)}${definition.suffix ?? ''}`
      const hasMin = min !== null && min !== undefined
      const hasMax = max !== null && max !== undefined
      return both(hasMin && hasMax
        ? `${say(min)}–${say(max)}`
        : hasMin
          ? `≥ ${say(min)}`
          : `≤ ${say(max!)}`)
    }
    case 'boolean':
      return both(options.yesLabel)
    case 'text':
      return both(`“${String(value)}”`)
    default:
      return both(String(value))
  }
}

/** The filters that are set, in the order of the definitions. */
export function appliedFilters(filters: FilterDefinition[], values: FilterValues, options: FilterTextOptions): AppliedFilter[] {
  return filters
    .filter(definition => isFilterActive(definition, values[definition.key]))
    .map(definition => ({
      key: definition.key,
      label: definition.label,
      ...filterText(definition, values[definition.key], options),
    }))
}

/** A copy of a value, also of one that is reactive, which `structuredClone` does not take. Values are plain data. */
export function cloneFilterValue<T>(value: T): T {
  return value === undefined
    ? value
    : JSON.parse(JSON.stringify(value)) as T
}

/** Values without the filters that are empty. */
export function cleanFilterValues(values: FilterValues): FilterValues {
  return Object.fromEntries(Object.entries(values).filter(([, value]) => !isEmptyFilterValue(value)))
}

/** The values every filter has when reset: its default, or nothing. */
export function defaultFilterValues(filters: FilterDefinition[]): FilterValues {
  return cleanFilterValues(Object.fromEntries(filters
    .filter(definition => definition.default !== undefined)
    .map(definition => [
      definition.key,
      cloneFilterValue(definition.default),
    ])))
}

/** A query of the URL, as routers give it. */
export type FilterQuery = Record<string, string | null | (string | null)[] | undefined>

/**
 * The values as a query of the URL: a list as the same key again (`status=a&status=b`), a
 * range as `start..end`, an open end left empty (`10..`). A filter at its default is left out.
 */
export function filtersToQuery(filters: FilterDefinition[], values: FilterValues): Record<string, string | string[]> {
  const query: Record<string, string | string[]> = {}
  for (const definition of filters) {
    const value = values[definition.key]
    if (!isFilterActive(definition, value))
      continue
    switch (definition.type) {
      case 'multiselect':
        query[definition.key] = (value as FilterOptionValue[]).map(String)
        break
      case 'daterange':
        query[definition.key] = (value as DateRange).join('..')
        break
      case 'numberrange': {
        const { min, max } = value as NumberRange
        query[definition.key] = `${min ?? ''}..${max ?? ''}`
        break
      }
      case 'custom':
        query[definition.key] = typeof value === 'string'
          ? value
          : JSON.stringify(value)
        break
      default:
        query[definition.key] = String(value)
    }
  }
  return query
}

/** The values from a query of the URL. What does not fit a filter is left out; a filter not in it has its default. */
export function filtersFromQuery(filters: FilterDefinition[], query: FilterQuery): FilterValues {
  const values = defaultFilterValues(filters)
  for (const definition of filters) {
    const raw = query[definition.key]
    if (raw === undefined || raw === null)
      continue
    const list = (Array.isArray(raw)
      ? raw
      : [raw]).filter((entry): entry is string => typeof entry === 'string')
    const first = list[0]
    if (first === undefined)
      continue
    const optionOf = (text: string): FilterOptionValue | undefined => {
      const options = filterOptions(definition)
      return options.length
        ? options.find(option => String(option.value) === text)?.value
        : text
    }
    let value: unknown
    switch (definition.type) {
      case 'select':
        value = optionOf(first)
        break
      case 'multiselect':
        value = list.map(optionOf).filter(entry => entry !== undefined)
        break
      case 'daterange': {
        const [start, end] = first.split('..')
        value = start && end && /^\d{4}-\d{2}-\d{2}$/.test(start) && /^\d{4}-\d{2}-\d{2}$/.test(end)
          ? [start, end]
          : undefined
        break
      }
      case 'numberrange': {
        const [min, max] = first.split('..').map(part => part === '' || part === undefined
          ? null
          : Number(part))
        value = [min, max].some(n => n !== null && Number.isNaN(n))
          ? undefined
          : { min, max }
        break
      }
      case 'boolean':
        value = first === 'true'
        break
      case 'custom':
        try {
          value = JSON.parse(first)
        }
        catch {
          value = first
        }
        break
      default:
        value = first
    }
    if (isEmptyFilterValue(value))
      delete values[definition.key]
    else
      values[definition.key] = value
  }
  return values
}
