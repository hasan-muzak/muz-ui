<script setup lang="ts" generic="T">
import type { SortContainer, SortEntry } from '../../internal/useDragSort'
import type { SortableListItemSlotProps, SortableListItemSlots, SortableListMove, SortableListProps } from './sortable-list'
import { computed, onBeforeUnmount, onMounted, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import { SORT_MESSAGES, useDragSort } from '../../internal/useDragSort'
import { mergeUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import { sortableListMaterial } from './sortable-list.material'
import { sortableListNormal } from './sortable-list.normal'

const _props = withDefaults(defineProps<SortableListProps>(), {
  handleIcon: 'drag_indicator',
  handleLabel: 'Move',
  size: 'md',
  instructions: 'Press Space to pick it up, the arrow keys to move it, Space to drop it and Escape to cancel.',
  disableAnimation: undefined,
})

const emit = defineEmits<{
  /** A row was dropped in a new place. In a group, both lists report it. */
  move: [move: SortableListMove<T>]
}>()
defineSlots<{
  /** The content of each row. Without it, the row's label. */
  item?: (props: SortableListItemSlotProps<T>) => unknown
  /** The same as `#item`, for `<MSortableList v-slot="{ item }">`. */
  default?: (props: SortableListItemSlotProps<T>) => unknown
}>()
/** The rows, in their order. */
const model = defineModel<T[]>({
  default: () => [],
})

const props = useDefaults(_props, 'MSortableList')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: sortableListMaterial, normal: sortableListNormal })
const ui = computed(() => recipe.value({ size: props.size, handle: !!props.handle }))

const id = useId()
const owner = Symbol('MSortableList')
const engine = useDragSort()
const root = useTemplateRef<HTMLElement>('root')
const list = useTemplateRef<{ $el: HTMLElement }>('list')

function field(item: unknown, name: string): unknown {
  return item !== null && typeof item === 'object'
    ? (item as Record<string, unknown>)[name]
    : undefined
}
function keyOf(item: unknown): string | number {
  const key = props.itemKey
    ? field(item, props.itemKey)
    : field(item, 'id') ?? field(item, 'key') ?? item
  return typeof key === 'number'
    ? key
    : String(key)
}
function nameOf(item: unknown): string {
  const name = props.itemLabel
    ? field(item, props.itemLabel)
    : field(item, 'label') ?? field(item, 'title') ?? field(item, 'name')
  return String(name ?? keyOf(item))
}
function locked(item: unknown): boolean {
  return !!props.disabled || field(item, 'disabled') === true
}
/** The parts of every row, then the item's own. */
function parts(item: unknown): SortableListItemSlots | undefined {
  return mergeUi<SortableListItemSlots>(props.ui, field(item, 'ui') as SortableListItemSlots | undefined)
}

/** A row's new list, kept until `moved`, when it goes out as the new `v-model`. */
let staged: T[] | undefined

const container: SortContainer = {
  id,
  group: props.group ?? id,
  owner,
  label: () => props.label,
  name: () => props.name,
  area: () => root.value,
  rows: () => list.value?.$el,
  items: () => model.value,
  keyOf,
  nameOf,
  locked,
  messages: () => ({
    ...SORT_MESSAGES,
    ...props.messages,
  }),
  update: (items) => {
    staged = items as T[]
  },
  moved: (move) => {
    if (staged)
      model.value = staged
    staged = undefined
    emit('move', {
      item: move.item as T,
      from: { list: move.from.name, index: move.from.index },
      to: { list: move.to.name, index: move.to.index },
    })
  },
}

let unregister: (() => void) | undefined
onMounted(() => {
  // The group is read here: it decides who trades with whom, once.
  container.group = props.group ?? id
  unregister = engine.register(container)
})
onBeforeUnmount(() => unregister?.())

const entries = computed<SortEntry[]>(() => engine.view(container))
/** A row of this list is moving, or moving into it. */
const dragging = computed(() => {
  const current = engine.drag.value
  return !!current && (current.from.container === id || current.to.container === id)
})
/** The copy under the pointer, drawn by the list it came from. */
const overlay = computed(() => {
  const current = engine.drag.value
  return current && !current.keyboard && current.from.container === id
    ? current
    : undefined
})
const announced = computed(() => engine.announcement.value?.owner === owner
  ? engine.announcement.value.text
  : '')

const instructionsId = `${id}-instructions`
/** The row is the handle: it takes the focus, the keys and the press. */
const wholeRow = computed(() => !props.handle)

function down(event: PointerEvent, entry: SortEntry): void {
  const row = (event.currentTarget as HTMLElement).closest<HTMLElement>('[data-mz-sort-key]')
  if (row) {
    engine.pointerDown({
      event,
      container: id,
      item: entry.item,
      row,
      wholeRow: wholeRow.value,
    })
  }
}
function key(event: KeyboardEvent, entry: SortEntry): void {
  // Keys inside the row, such as in a field, are the field's.
  if (event.target !== event.currentTarget)
    return
  if (engine.keyDown(event, id, entry.item))
    event.preventDefault()
}
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    :data-dragging="dragging ? '' : undefined"
  >
    <TransitionGroup
      ref="list"
      tag="ul"
      :move-class="animationDisabled ? '' : ui.moving({ class: props.ui?.moving })"
      :class="ui.items({ class: props.ui?.items })"
      :aria-label="props.label"
      :data-empty="entries.length ? undefined : ''"
    >
      <li
        v-for="(entry, index) in entries"
        :key="String(entry.key)"
        :data-mz-sort-key="String(entry.key)"
        :data-mz-sort-handle="wholeRow ? String(entry.key) : undefined"
        :class="ui.item({ class: parts(entry.item)?.item })"
        :tabindex="wholeRow && !locked(entry.item) ? 0 : undefined"
        :aria-describedby="wholeRow && !locked(entry.item) ? instructionsId : undefined"
        :data-whole="wholeRow && !locked(entry.item) ? '' : undefined"
        :data-placeholder="entry.placeholder ? '' : undefined"
        :data-lifted="entry.lifted ? '' : undefined"
        :data-locked="locked(entry.item) ? '' : undefined"
        @pointerdown="wholeRow && down($event, entry)"
        @keydown="wholeRow && key($event, entry)"
        @dragstart.prevent
      >
        <button
          v-if="props.handle"
          type="button"
          :class="ui.handle({ class: parts(entry.item)?.handle })"
          :disabled="locked(entry.item)"
          :aria-label="`${props.handleLabel} ${nameOf(entry.item)}`"
          :aria-describedby="instructionsId"
          :data-mz-sort-handle="String(entry.key)"
          @pointerdown="down($event, entry)"
          @keydown="key($event, entry)"
        >
          <MIcon :name="props.handleIcon" :class="ui.handleIcon({ class: parts(entry.item)?.handleIcon })" />
        </button>
        <div :class="ui.content({ class: parts(entry.item)?.content })">
          <slot name="item" :item="entry.item as T" :index="index" :placeholder="entry.placeholder" :lifted="entry.lifted" :overlay="false">
            <slot :item="entry.item as T" :index="index" :placeholder="entry.placeholder" :lifted="entry.lifted" :overlay="false">
              {{ nameOf(entry.item) }}
            </slot>
          </slot>
        </div>
        <span v-if="entry.placeholder" :class="ui.indicator({ class: parts(entry.item)?.indicator })" />
      </li>
    </TransitionGroup>
    <span :id="instructionsId" class="sr-only">{{ props.instructions }}</span>
    <span class="sr-only" aria-live="assertive" aria-atomic="true">{{ announced }}</span>

    <Portal v-if="overlay" :animation-disabled="animationDisabled">
      <div
        aria-hidden="true"
        :class="ui.item({ class: [parts(overlay.item)?.item, ui.overlay({ class: props.ui?.overlay })] })"
        :style="{ width: `${overlay.width}px`, height: `${overlay.height}px`, transform: `translate(${overlay.x}px, ${overlay.y}px)` }"
      >
        <span v-if="props.handle" :class="ui.handle({ class: parts(overlay.item)?.handle })">
          <MIcon :name="props.handleIcon" :class="ui.handleIcon({ class: parts(overlay.item)?.handleIcon })" />
        </span>
        <div :class="ui.content({ class: parts(overlay.item)?.content })">
          <slot name="item" :item="overlay.item as T" :index="overlay.to.index" :placeholder="false" :lifted="true" :overlay="true">
            <slot :item="overlay.item as T" :index="overlay.to.index" :placeholder="false" :lifted="true" :overlay="true">
              {{ nameOf(overlay.item) }}
            </slot>
          </slot>
        </div>
      </div>
    </Portal>
  </div>
</template>
