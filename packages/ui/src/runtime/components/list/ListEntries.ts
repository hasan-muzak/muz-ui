import type { FunctionalComponent, Slots } from 'vue'
import type { ListEntry, ListItemData } from './list'
import { h, mergeProps } from 'vue'
import MDivider from '../divider/Divider.vue'
import MListGroup from './ListGroup.vue'
import MListItem from './ListItem.vue'

/** Slots of a list or menu that fill a part of every row made from `items`. */
export interface ListEntrySlots {
  /** With `items`: replaces each title. */
  title?: (props: { item: ListItemData }) => unknown
  /** With `items`: replaces each description. */
  description?: (props: { item: ListItemData }) => unknown
  /** With `items`: replaces each icon or picture. */
  leading?: (props: { item: ListItemData }) => unknown
  /** With `items`: replaces the text at the end of each row. */
  trailing?: (props: { item: ListItemData }) => unknown
}

const ROW_SLOTS: Record<string, string> = {
  title: 'default',
  description: 'description',
  leading: 'leading',
  trailing: 'trailing',
  actions: 'actions',
}

/** `items` → rows, groups and dividers, at any depth. Not exported. */
const ListEntries: FunctionalComponent<{
  items?: ListEntry[]
  /** The slots of the list, for every row. */
  rows?: Slots
  onChoose?: (item: ListItemData, event: MouseEvent) => void
}> = ({ items, rows, onChoose }) => items?.map((entry, index) => {
  if (entry.type === 'divider')
    return h(MDivider, { key: index, label: entry.label })

  const { type, items: inner, ...props } = entry
  const nested = inner && (() => h(ListEntries, { items: inner, rows, onChoose }))
  if (type === 'group')
    return h(MListGroup, { key: index, ...props }, { default: nested })

  const slots: Record<string, () => unknown> = {}
  for (const [name, target] of Object.entries(ROW_SLOTS)) {
    const slot = rows?.[name]
    if (slot)
      slots[target] = () => slot({ item: entry })
  }
  if (nested)
    slots.items = nested
  // `items` also goes in as a prop: an item has to know what is inside it before that is rendered.
  return h(MListItem, mergeProps({
    key: String(entry.value ?? index),
    items: inner,
  }, props, inner
    ? {}
    : {
        onClick: (event: MouseEvent) => onChoose?.(entry as ListItemData, event),
      }) as any, slots as any)
})
ListEntries.props = ['items', 'rows', 'onChoose']
ListEntries.inheritAttrs = false

export default ListEntries
