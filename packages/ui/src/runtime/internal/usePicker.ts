import type { ComputedRef, Ref } from 'vue'
import type { ComboboxProps, SelectEntry, SelectOption, SelectProps, SelectValue } from '../components/select/select'
import type { SearchText } from '../utils/search'
import { useTimeoutFn } from '@vueuse/core'
import { computed, shallowRef, watch } from 'vue'
import { createRank, fold } from '../utils/search'

export type PickerKind = 'select' | 'autocomplete' | 'combobox'
export type PickerSettings = SelectProps & ComboboxProps
export type PickerModel = SelectValue | SelectValue[] | null | undefined

export type PickerRow
  = | { type: 'option', key: string, option: SelectOption, label: string, disabled: boolean, position: number, group?: string }
    | { type: 'group', key: string, label: string }
    | { type: 'divider', key: string }
    /** Selects everything that is shown. */
    | { type: 'all', key: string, label: string }
    /** Adds what was typed. */
    | { type: 'add', key: string, label: string, text: string }

type OptionRow = Extract<PickerRow, { type: 'option' }>
interface Section {
  type: 'options' | 'group' | 'divider'
  label?: string
  key: string
  options: { row: OptionRow, text: SearchText }[]
}

export function labelOf(option: SelectOption): string {
  return option.label ?? String(option.value)
}
function isChoosable(row: PickerRow | undefined): row is Exclude<PickerRow, { type: 'group' | 'divider' }> {
  return !!row && row.type !== 'group' && row.type !== 'divider' && !(row.type === 'option' && row.disabled)
}

/**
 * What is selected, what is typed, which rows there are and which of them is
 * highlighted. Knows nothing about elements. Focus stays in the field, so a row
 * does not have to be in the page to be the highlighted one.
 */
export function usePicker(kind: PickerKind, props: PickerSettings, state: {
  model: Ref<PickerModel>
  search: Ref<string>
  open: Ref<boolean>
  onSelect: (option: SelectOption) => void
}) {
  const { model, search, open } = state
  const canChange = computed(() => !props.disabled && !props.readonly)
  const closes = computed(() => props.closeOnSelect ?? !props.multiple)

  /* ── Options ── */

  const sections = computed<Section[]>(() => {
    const result: Section[] = []
    let current: Section | undefined
    const add = (section: Section, entry: SelectOption | string | number): void => {
      const option = typeof entry === 'object'
        ? entry
        : { value: entry }
      const label = labelOf(option)
      section.options.push({
        row: {
          type: 'option',
          key: `${typeof option.value}:${option.value}`,
          option,
          label,
          disabled: !!option.disabled,
          position: 0,
          group: section.type === 'group'
            ? section.key
            : undefined,
        },
        text: {
          label: fold(label),
          rest: option.description || option.keywords
            ? fold(`${option.description ?? ''}\n${option.keywords ?? ''}`)
            : '',
        },
      })
    }
    props.options?.forEach((entry: SelectEntry, index) => {
      if (typeof entry === 'object' && !('value' in entry)) {
        const isGroup = 'options' in entry
        const section: Section = {
          type: isGroup ? 'group' : 'divider',
          key: `section-${index}`,
          label: isGroup ? entry.label : undefined,
          options: [],
        }
        if (isGroup)
          entry.options.forEach(option => add(section, option))
        result.push(section)
        current = undefined
        return
      }
      if (!current)
        result.push(current = { type: 'options', key: `options-${index}`, options: [] })
      add(current, entry)
    })
    return result
  })
  const byValue = computed(() => new Map(sections.value.flatMap(section => section.options.map(({ row }) => [row.option.value, row.option] as const))))

  /* ── Selection ── */

  const values = computed<SelectValue[]>(() => {
    const value = model.value
    return Array.isArray(value)
      ? value
      : value === null || value === undefined || (value === '' && !byValue.value.has(''))
        ? []
        : [value]
  })
  const chosen = computed(() => new Set(values.value))
  /** Options that come from a server are gone after the next search, and what is selected keeps its label. */
  const seen = new Map<SelectValue, SelectOption>()
  watch([byValue, values], () => {
    for (const value of values.value) {
      const option = byValue.value.get(value)
      if (option)
        seen.set(value, option)
    }
  }, { immediate: true, flush: 'sync' })
  const selected = computed<SelectOption[]>(() => values.value.map(value => byValue.value.get(value) ?? seen.get(value) ?? { value }))

  function setValues(next: SelectValue[]): void {
    model.value = props.multiple
      ? next
      : next[0] ?? null
  }

  /* ── Text ── */

  /** Ours, because the model is only there after the parent has rendered, and the field can be left before. */
  const typed = shallowRef(search.value)
  watch(search, (value) => {
    typed.value = value
  }, { flush: 'sync' })
  function setSearch(value: string): void {
    typed.value = value
    search.value = value
  }
  /** Someone is changing the text of a single value. With `multiple` the text is only ever the search. */
  const isEditing = shallowRef(false)
  const text = computed(() => props.multiple || isEditing.value
    ? typed.value
    : selected.value[0]
      ? labelOf(selected.value[0])
      : '')
  const query = computed(() => kind !== 'select' && (props.multiple || isEditing.value)
    ? typed.value.trim()
    : '')
  const byLabel = computed(() => {
    const result = new Map<string, SelectOption>()
    for (const { row, text } of sections.value.flatMap(section => section.options)) {
      if (!row.disabled && !result.has(text.label))
        result.set(text.label, row.option)
    }
    return result
  })
  /** The option someone has typed in full. */
  function exact(label: string): SelectOption | undefined {
    const folded = fold(label.trim())
    return byLabel.value.get(folded)
  }
  function stopEditing(): void {
    isEditing.value = false
    setSearch('')
  }

  /* ── Rows ── */

  const rows = computed<PickerRow[]>(() => {
    const hasQuery = query.value !== ''
    const { filter } = props
    const rank = createRank(query.value)
    const result: PickerRow[] = []
    const found: OptionRow[] = []
    for (const section of sections.value) {
      let options = section.options
      if (hasQuery && typeof filter === 'function') {
        options = options.filter(({ row }) => filter(row.option, query.value))
      }
      else if (hasQuery && filter !== false) {
        options = options
          .map(item => ({
            item,
            rank: rank(item.text),
          }))
          .filter(({ rank }) => rank !== undefined)
          .sort((a, b) => a.rank! - b.rank!)
          .map(({ item }) => item)
      }
      if (section.type === 'divider') {
        if (!hasQuery)
          result.push({ type: 'divider', key: section.key })
        continue
      }
      if (!options.length)
        continue
      if (section.type === 'group')
        result.push({ type: 'group', key: section.key, label: section.label ?? '' })
      for (const { row } of options) {
        const next = { ...row, position: found.length + 1 }
        found.push(next)
        result.push(next)
      }
    }
    if (props.multiple && props.selectAllLabel && found.some(row => !row.disabled))
      result.unshift({ type: 'all', key: 'all', label: props.selectAllLabel })
    if (kind === 'combobox' && props.multiple && props.options?.length && hasQuery && !exact(query.value) && !chosen.value.has(query.value)) {
      result.unshift({
        type: 'add',
        key: 'add',
        label: (props.addLabel ?? '').replace('{text}', () => query.value),
        text: query.value,
      })
    }
    return result
  })
  const indexes = computed(() => new Map(rows.value.map((row, index) => [row.key, index])))
  const found = computed(() => rows.value.filter((row): row is OptionRow => row.type === 'option'))
  const choosable = computed(() => found.value.filter(row => !row.disabled))
  const allState = computed<boolean | 'some'>(() => {
    const count = choosable.value.filter(row => chosen.value.has(row.option.value)).length
    return count > 0 && (count === choosable.value.length || 'some')
  })

  /* ── The highlighted row ── */

  const activeKey = shallowRef<string>()
  /** What moved the highlight. The list does not scroll after the pointer. */
  const activeBy = shallowRef<'keys' | 'pointer' | 'auto'>('auto')
  const activeIndex = computed(() => activeKey.value === undefined
    ? -1
    : indexes.value.get(activeKey.value) ?? -1)

  function activate(index: number, by: 'keys' | 'pointer' | 'auto'): void {
    activeBy.value = by
    activeKey.value = rows.value[index]?.key
  }
  /** The nearest row that can be chosen, from `index` on. */
  function seek(index: number, direction: 1 | -1): number {
    for (let at = index; at >= 0 && at < rows.value.length; at += direction) {
      if (isChoosable(rows.value[at]))
        return at
    }
    return -1
  }
  function move(by: number): void {
    const direction = by > 0
      ? 1
      : -1
    const { length } = rows.value
    const from = activeIndex.value < 0
      ? direction > 0
        ? -1
        : length
      : activeIndex.value
    const target = Math.min(length - 1, Math.max(0, from + by))
    let next = seek(target, direction)
    // Past the last one that can be chosen: as far as it goes.
    if (next < 0) {
      next = seek(target, direction > 0
        ? -1
        : 1)
    }
    if (next >= 0)
      activate(next, 'keys')
  }
  function moveTo(end: 'first' | 'last'): void {
    activate(end === 'first'
      ? seek(0, 1)
      : seek(rows.value.length - 1, -1), 'keys')
  }
  // What Enter will do after typing. A combobox takes the text as it is, unless it is one of the options.
  watch(query, () => {
    if (!query.value)
      return
    if (kind === 'autocomplete') {
      activate(rows.value.findIndex(row => row.type === 'option' && !row.disabled), 'auto')
      return
    }
    const option = props.multiple
      ? exact(query.value)
      : undefined
    // Someone who types it again does not want it gone.
    activate(option && !chosen.value.has(option.value)
      ? rows.value.findIndex(row => row.type === 'option' && row.option === option)
      : rows.value.findIndex(row => row.type === 'add'), 'auto')
  })
  // The same when the options of a server arrive.
  watch(rows, () => {
    if (kind === 'autocomplete' && query.value && activeIndex.value < 0)
      activate(rows.value.findIndex(row => row.type === 'option' && !row.disabled), 'auto')
  })

  /* ── Changes ── */

  function show(start?: 'first' | 'last'): void {
    if (!canChange.value || open.value)
      return
    open.value = true
    const current = rows.value.findIndex(row => row.type === 'option' && chosen.value.has(row.option.value))
    if (current >= 0)
      activate(current, 'auto')
    else if (start)
      moveTo(start)
    else
      activate(-1, 'auto')
  }
  function hide(): void {
    open.value = false
    activeKey.value = undefined
  }
  function toggle(value: SelectValue): void {
    setValues(chosen.value.has(value)
      ? values.value.filter(other => other !== value)
      : [...values.value, value])
  }
  /** All at once: a parent's value is only there after it has rendered. */
  function addTexts(texts: string[]): void {
    const next = new Set(values.value)
    for (const text of texts.map(text => text.trim()).filter(Boolean))
      next.add(exact(text)?.value ?? text)
    if (next.size > values.value.length)
      setValues([...next])
  }
  function choose(row: PickerRow | undefined): boolean {
    if (!isChoosable(row) || !canChange.value)
      return false
    if (row.type === 'all') {
      const found = choosable.value.map(({ option }) => option.value)
      setValues(allState.value === true
        ? values.value.filter(value => !found.includes(value))
        : [
            ...new Set([
              ...values.value,
              ...found,
            ]),
          ])
      return true
    }
    if (row.type === 'add') {
      addTexts([row.text])
    }
    else {
      seen.set(row.option.value, row.option)
      props.multiple
        ? toggle(row.option.value)
        : setValues([row.option.value])
    }
    stopEditing()
    if (closes.value) {
      hide()
    }
    else {
      activate(row.type === 'option'
        ? indexes.value.get(row.key) ?? -1
        : -1, 'auto')
    }
    if (row.type === 'option')
      state.onSelect(row.option)
    return true
  }
  function remove(value: SelectValue): void {
    if (canChange.value)
      setValues(values.value.filter(other => other !== value))
  }
  function clear(): void {
    setValues([])
    stopEditing()
  }

  /** Someone typed. */
  function type(next: string): void {
    if (!canChange.value)
      return
    if (kind === 'combobox' && props.multiple && props.separators?.length) {
      const parts = props.separators.reduce<string[]>((parts, separator) => parts.flatMap(part => part.split(separator)), [next])
      next = parts.pop()!.trimStart()
      addTexts(parts)
    }
    isEditing.value = true
    setSearch(next)
    if (!props.multiple) {
      if (kind === 'combobox') {
        setValues(next.trim()
          ? [exact(next)?.value ?? next.trim()]
          : [])
      }
      else if (!next) {
        setValues([])
      }
    }
    open.value = true
    if (!next)
      activate(-1, 'auto')
  }
  /** The field is left: text that is not a value yet becomes one, or goes. */
  function leave(): void {
    if (query.value) {
      if (kind === 'combobox' && props.multiple) {
        addTexts([query.value])
      }
      else if (kind === 'autocomplete' && !props.multiple) {
        const option = exact(query.value)
        if (option)
          setValues([option.value])
      }
    }
    if (kind !== 'select')
      stopEditing()
    hide()
  }

  /* ── Typing in a select ── */

  let keys = ''
  const forget = useTimeoutFn(() => {
    keys = ''
  }, 700, { immediate: false })
  /** Go to the next option that starts with these keys. */
  function typeahead(char: string): boolean {
    // A space chooses, unless it is the one in `New York`.
    if (char === ' ' && !(keys && found.value.some(row => fold(row.label).startsWith(`${keys} `))))
      return false
    keys += fold(char)
    forget.start()
    show()
    const isRepeated = [...keys].every(other => other === keys[0])
    const start = isRepeated
      ? keys[0]!
      : keys
    const { length } = rows.value
    const from = Math.max(0, activeIndex.value + (isRepeated
      ? 1
      : 0))
    for (let step = 0; step < length; step++) {
      const index = (from + step) % length
      const row = rows.value[index]
      if (row?.type === 'option' && !row.disabled && fold(row.label).startsWith(start)) {
        activate(index, 'keys')
        break
      }
    }
    return true
  }

  return {
    canChange,
    values,
    chosen,
    selected,
    text,
    query,
    isEditing: isEditing as Readonly<Ref<boolean>>,
    rows: rows as ComputedRef<PickerRow[]>,
    found,
    allState,
    activeIndex,
    activeBy,
    activate,
    move,
    moveTo,
    show,
    hide,
    choose,
    remove,
    clear,
    type,
    leave,
    stopEditing,
    typeahead,
  }
}
export type Picker = ReturnType<typeof usePicker>
