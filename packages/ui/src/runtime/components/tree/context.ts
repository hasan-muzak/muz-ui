import type { TreeItemSelectEvent, TreeItemToggleEvent } from 'reka-ui'
import type { ComputedRef, InjectionKey } from 'vue'
import type { Link } from '../../internal/useLink'
import type { TreeItem, TreeItemSlots, TreeProps } from './tree'
import type { treeMaterial } from './tree.material'

/** One row as Reka flattens the tree: the item, how deep it is and its ARIA position. */
export interface TreeRowData {
  _id: string
  value: TreeItem
  level: number
  hasChildren: boolean
  bind: { 'aria-setsize': number, 'aria-posinset': number }
}

export type CheckState = boolean | 'indeterminate'

/** What the tree gives each of its rows. Not exported from the package. */
export interface TreeContext {
  settings: TreeProps
  ui: ComputedRef<ReturnType<typeof treeMaterial>>
  /** The tree's `ui`, then the item's own. */
  parts: (item: TreeItem) => TreeItemSlots | undefined
  query: ComputedRef<string>
  link: (item: TreeItem) => Link | undefined
  checkState: (item: TreeItem) => CheckState
  toggleCheck: (item: TreeItem) => void
  isLoading: (item: TreeItem) => boolean
  isFailed: (item: TreeItem) => boolean
  retry: (item: TreeItem) => void
  /** Opens or closes it, from its arrow. */
  toggle: (item: TreeItem) => void
  onSelect: (event: TreeItemSelectEvent<TreeItem>, item: TreeItem) => void
  onToggle: (event: TreeItemToggleEvent<TreeItem>, item: TreeItem) => void
}

export const TREE: InjectionKey<TreeContext> = Symbol('MTree')
