<script setup lang="ts">
import type { TreeItemSelectEvent, TreeItemToggleEvent } from 'reka-ui'
import type { CheckState, TreeContext, TreeRowData } from './context'
import type { TreeItem, TreeProps, TreeValue } from './tree'
import { TreeRoot, TreeVirtualizer } from 'reka-ui'
import { computed, onMounted, provide, ref, shallowReactive, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLinkResolver } from '../../internal/useLink'
import { createRank, fold } from '../../utils/search'
import { TONE_CLASS } from '../../utils/tone'
import { mergeUi } from '../../utils/ui'
import { TREE } from './context'
import { treeMaterial } from './tree.material'
import { treeNormal } from './tree.normal'
import TreeRow from './TreeRow.vue'

// Attributes such as `aria-label` name the tree itself.
defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TreeProps>(), {
  selection: 'none',
  propagate: true,
  size: 'md',
  color: 'primary',
  emptyText: 'Nothing found',
  errorText: 'Could not load',
  retryLabel: 'Retry',
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Replaces what is after the arrow and the checkbox: the icon, the label, the badge and `trailing`. */
  item?: (props: { item: TreeItem, level: number }) => unknown
  /** Replaces the label. */
  label?: (props: { item: TreeItem, level: number }) => unknown
  /** Text or a mark at the end of a row. It is part of the row, so nothing clickable. */
  trailing?: (props: { item: TreeItem, level: number }) => unknown
  /** Buttons at the end of a row, shown while it is pointed at or has focus. Their keys and clicks stay theirs. */
  actions?: (props: { item: TreeItem, level: number }) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The value of the selected row, or a list of them with `selection="multiple"`. */
const model = defineModel<TreeValue | TreeValue[] | undefined>({ default: undefined })
/** The values of the open items. Works without `v-model` too. */
const expanded = defineModel<TreeValue[]>('expanded', {
  default: () => [],
})
/** The values of the checked items, with `checkable`. Works without `v-model` too. */
const checked = defineModel<TreeValue[]>('checked', {
  default: () => [],
})

const props = useDefaults(_props, 'MTree')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: treeMaterial, normal: treeNormal })
const ui = computed(() => recipe.value({ size: props.size, virtual: !!props.virtual }))

// ── The items ───────────────────────────────────────────────────────────────
/** Children that `load` brought, by the value of their parent. */
const loaded = shallowReactive(new Map<TreeValue, TreeItem[]>())
const loading = shallowReactive(new Set<TreeValue>())
const failed = shallowReactive(new Set<TreeValue>())

function childrenOf(item: TreeItem): TreeItem[] | undefined {
  return item.children ?? loaded.get(item.value)
}

interface Node {
  item: TreeItem
  parent?: Node
}
/** Every item known so far, by its value. */
const nodes = computed(() => {
  const out = new Map<TreeValue, Node>()
  const walk = (list: TreeItem[], parent?: Node): void => {
    for (const item of list) {
      const node = { item, parent }
      out.set(item.value, node)
      const children = childrenOf(item)
      if (children)
        walk(children, node)
    }
  }
  walk(props.items ?? [])
  return out
})
function ancestorsOf(value: TreeValue): TreeValue[] {
  const out: TreeValue[] = []
  for (let node = nodes.value.get(value)?.parent; node; node = node.parent)
    out.push(node.item.value)
  return out
}
function descendantsOf(item: TreeItem): TreeItem[] {
  return (childrenOf(item) ?? []).flatMap(child => [
    child,
    ...descendantsOf(child),
  ])
}
/**
 * Opened by the tree itself, until `expanded` says so too: with `v-model` the new value
 * only comes back after a render, and the first render has to show it already.
 */
const opening = ref<TreeValue[]>([])
/** What is open: `expanded`, and what the tree has just opened. */
const isOpen = computed(() => [
  ...new Set([
    ...expanded.value,
    ...opening.value,
  ]),
])
watch(expanded, (now) => {
  opening.value = opening.value.filter(value => !now.includes(value))
})
function setOpen(values: TreeValue[]): void {
  opening.value = []
  expanded.value = values
}
function open(values: Iterable<TreeValue>): void {
  const added = [...values].filter(value => !isOpen.value.includes(value))
  if (!added.length)
    return
  opening.value = [
    ...new Set([
      ...opening.value,
      ...added,
    ]),
  ]
  expanded.value = [...isOpen.value]
}

// From data, known before the first render, so the server sends the current page unfolded.
open([
  ...nodes.value.values(),
].filter(node => node.item.active).flatMap(node => ancestorsOf(node.item.value)))

// ── Filter ──────────────────────────────────────────────────────────────────
const query = computed(() => props.filter?.trim() ?? '')
/** The items to show: those that match with all their own, and the items around them. */
const shown = computed<TreeItem[]>(() => {
  const items = props.items ?? []
  if (!query.value)
    return items
  const rank = createRank(query.value)
  const prune = (list: TreeItem[]): TreeItem[] => list.flatMap((item) => {
    if (rank({
      label: fold(item.label),
      rest: '',
    }) !== undefined) {
      return [item]
    }
    const inside = prune(childrenOf(item) ?? [])
    return inside.length
      ? [
          { ...item, children: inside },
        ]
      : []
  })
  return prune(items)
})
// The items around what was found open, once for each new filter: they can be closed again.
watch(query, (text) => {
  if (!text)
    return
  const rank = createRank(text)
  open([
    ...nodes.value.values(),
  ]
    .filter(node => rank({
      label: fold(node.item.label),
      rest: '',
    }) !== undefined)
    .flatMap(node => ancestorsOf(node.item.value)))
}, { immediate: true })

// ── Loading ─────────────────────────────────────────────────────────────────
function needsLoad(item: TreeItem): boolean {
  return !!(props.load && item.hasChildren && !item.children && !loaded.has(item.value) && !loading.has(item.value))
}
function loadChildren(values: TreeValue[]): void {
  for (const value of values) {
    const item = nodes.value.get(value)?.item
    if (!item || !needsLoad(item))
      continue
    loading.add(value)
    failed.delete(value)
    props.load!(item).then((children) => {
      loaded.set(value, children)
      // A checked item checks what it turns out to have inside.
      if (props.checkable && props.propagate && checked.value.includes(value)) {
        checked.value = [
          ...new Set([
            ...checked.value,
            ...descendantsOf(item).map(child => child.value),
          ]),
        ]
      }
    }, () => {
      failed.add(value)
      setOpen(isOpen.value.filter(other => other !== value))
    }).finally(() => loading.delete(value))
  }
}
// Not on the server: what is open at first loads once the page is there.
onMounted(() => loadChildren(isOpen.value))
watch(isOpen, (now, before) => loadChildren(now.filter(value => !before.includes(value))))

/** Reka's keys are text; the values are given back as they were. */
const keyFor = (item: TreeItem): string => String(item.value)
const rekaExpanded = computed(() => isOpen.value.map(String))
function onExpanded(keys: string[]): void {
  const values = new Map([
    ...nodes.value.keys(),
  ].map(value => [
    String(value),
    value,
  ]))
  setOpen(keys.map(key => values.get(key) ?? key))
}

function getChildren(item: TreeItem): TreeItem[] | undefined {
  return childrenOf(item) ?? (item.hasChildren
    ? []
    : undefined)
}

// ── Selection ───────────────────────────────────────────────────────────────
const multiple = computed(() => props.selection === 'multiple')
function toItem(value: TreeValue): TreeItem {
  return nodes.value.get(value)?.item ?? {
    value,
    label: String(value),
  }
}
/** Reka holds the items themselves. */
const selected = computed(() => {
  if (props.selection === 'none')
    return undefined
  const value = model.value
  if (multiple.value) {
    return (Array.isArray(value)
      ? value
      : value === undefined
        ? []
        : [value]).map(toItem)
  }
  return value === undefined || Array.isArray(value)
    ? undefined
    : toItem(value)
})
function onModel(value: unknown): void {
  model.value = Array.isArray(value)
    ? (value as TreeItem[]).map(item => item.value)
    : (value as TreeItem | undefined)?.value
}

// ── Checks ──────────────────────────────────────────────────────────────────
/** Whether each item is checked, all at once rather than once per row. */
const checkStates = computed(() => {
  const states = new Map<TreeValue, CheckState>()
  if (!props.checkable)
    return states
  const set = new Set(checked.value)
  /** Whether anything in it is checked. */
  const visit = (item: TreeItem): boolean => {
    let any = false
    for (const child of childrenOf(item) ?? []) {
      if (visit(child))
        any = true
    }
    const own = set.has(item.value)
    states.set(item.value, own || (!props.propagate || !any
      ? own
      : 'indeterminate'))
    return own || any
  }
  for (const item of props.items ?? [])
    visit(item)
  return states
})
function toggleCheck(item: TreeItem): void {
  const set = new Set(checked.value)
  const on = checkStates.value.get(item.value) !== true
  const changed = props.propagate
    ? [
        item,
        ...descendantsOf(item).filter(child => !child.disabled),
      ]
    : [item]
  for (const each of changed) {
    if (on)
      set.add(each.value)
    else
      set.delete(each.value)
  }
  // An item is checked when all of its own are.
  if (props.propagate) {
    for (let node = nodes.value.get(item.value)?.parent; node; node = node.parent) {
      if ((childrenOf(node.item) ?? []).every(child => set.has(child.value)))
        set.add(node.item.value)
      else
        set.delete(node.item.value)
    }
  }
  checked.value = [...set]
}

// ── Rows ────────────────────────────────────────────────────────────────────
const resolveLink = useLinkResolver()

/** The key Reka's event came from, if it came from one. */
function pressedKey(event: TreeItemSelectEvent<TreeItem> | TreeItemToggleEvent<TreeItem>): string | undefined {
  const original = event.detail.originalEvent
  return original instanceof KeyboardEvent
    ? original.key
    : undefined
}

function onSelect(event: TreeItemSelectEvent<TreeItem>, item: TreeItem): void {
  const key = pressedKey(event)
  if (item.to !== undefined || item.href !== undefined) {
    event.preventDefault()
    // Reka takes Enter for itself; the link still goes.
    if (key === 'Enter')
      (event.detail.originalEvent.target as HTMLElement).click()
    return
  }
  if (props.checkable && (props.selection === 'none' || key === ' ')) {
    event.preventDefault()
    toggleCheck(item)
    return
  }
  if (props.selection === 'none')
    event.preventDefault()
}
function onToggle(event: TreeItemToggleEvent<TreeItem>, item: TreeItem): void {
  // A click on a checkable row checks it; its arrow opens it.
  if (props.checkable && !pressedKey(event))
    event.preventDefault()
  else if (failed.has(item.value))
    failed.delete(item.value)
}
function toggle(item: TreeItem): void {
  failed.delete(item.value)
  setOpen(isOpen.value.includes(item.value)
    ? isOpen.value.filter(value => value !== item.value)
    : [...isOpen.value, item.value])
}
function retry(item: TreeItem): void {
  failed.delete(item.value)
  open([item.value])
}

const context: TreeContext = {
  settings: props,
  ui,
  parts: item => mergeUi(props.ui, item.ui),
  query,
  link: item => resolveLink(item.to, item.href),
  checkState: item => checkStates.value.get(item.value) ?? false,
  toggleCheck,
  isLoading: item => loading.has(item.value),
  isFailed: item => failed.has(item.value),
  retry,
  toggle,
  onSelect,
  onToggle,
}
provide(TREE, context)

// ── Virtual ─────────────────────────────────────────────────────────────────
/** Row heights in rem, as the recipe sets them. */
const ROW_REM = {
  xs: 1.5,
  sm: 1.75,
  md: 2.75,
  lg: 2.75,
  xl: 3.5,
} as const
/** The root font size. 16 until the page is there, so the server and the first render agree. */
const rem = ref(16)
onMounted(() => {
  if (props.virtual)
    rem.value = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
})
const rowHeight = computed(() => ROW_REM[props.size ?? 'md'] * rem.value)
const textOf = (item: TreeItem): string => item.label.toLowerCase()

/** The slots that go on to every row. */
const rowSlots = computed(() => (['item', 'label', 'trailing', 'actions'] as const).filter(name => slots[name]))
</script>

<template>
  <div :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.root, props.class] })" :data-mz-motion="motionAttr">
    <TreeRoot
      v-if="shown.length"
      v-slot="{ flattenItems }"
      v-bind="$attrs"
      as="div"
      :items="shown"
      :get-key="keyFor"
      :get-children="getChildren"
      :model-value="selected"
      :multiple="multiple"
      :selection-behavior="multiple ? 'toggle' : 'replace'"
      :expanded="rekaExpanded"
      :disabled="props.disabled"
      :class="ui.tree({ class: props.ui?.tree })"
      @update:model-value="onModel"
      @update:expanded="onExpanded"
    >
      <TreeVirtualizer v-if="props.virtual" :key="rem" v-slot="{ item }" :estimate-size="rowHeight" :text-content="textOf as (item: Record<string, any>) => string">
        <TreeRow :row="item as unknown as TreeRowData">
          <template v-for="name in rowSlots" #[name]="scope">
            <slot :name="name" v-bind="scope" />
          </template>
        </TreeRow>
      </TreeVirtualizer>
      <template v-else>
        <TreeRow v-for="row in flattenItems" :key="row._id" :row="row as unknown as TreeRowData">
          <template v-for="name in rowSlots" #[name]="scope">
            <slot :name="name" v-bind="scope" />
          </template>
        </TreeRow>
      </template>
    </TreeRoot>
    <div v-else :class="ui.empty({ class: props.ui?.empty })">
      <slot name="empty">
        {{ props.emptyText }}
      </slot>
    </div>
  </div>
</template>
