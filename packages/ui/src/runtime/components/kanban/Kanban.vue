<script setup lang="ts" generic="C extends KanbanCard = KanbanCard">
import type { SortContainer, SortEntry } from '../../internal/useDragSort'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { TagSize, TagSlots } from '../tag/tag'
import type { KanbanCard, KanbanCardSlotProps, KanbanCardSlots, KanbanColumn, KanbanColumnSlots, KanbanMove, KanbanProps, KanbanSize, KanbanTag } from './kanban'
import { computed, onBeforeUnmount, onMounted, useId, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import { SORT_MESSAGES, useDragSort } from '../../internal/useDragSort'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import MAvatar from '../avatar/Avatar.vue'
import MTag from '../tag/Tag.vue'
import { kanbanMaterial } from './kanban.material'
import { kanbanNormal } from './kanban.normal'

const _props = withDefaults(defineProps<KanbanProps>(), {
  size: 'md',
  emptyText: 'No cards',
  instructions: 'Press Space to pick it up, the arrow keys to move it, Space to drop it and Escape to cancel.',
  disableAnimation: undefined,
})

const emit = defineEmits<{
  /** A card was dropped in a new place. */
  move: [move: KanbanMove<C>]
  /** A card was pressed, with `cardClickable`. */
  cardClick: [card: C, column: KanbanColumn<C>]
}>()
defineSlots<{
  /** The content of each card. Without it: title, description, tags and avatar. */
  'card'?: (props: KanbanCardSlotProps<C>) => unknown
  /** Replaces the swatch, title and count at the top of a column. */
  'column-header'?: (props: { column: KanbanColumn<C>, count: number, over: boolean }) => unknown
  /** Under a column's cards, such as a button that adds one. */
  'column-footer'?: (props: { column: KanbanColumn<C> }) => unknown
  /** In a column without cards. Replaces `emptyText`. */
  'empty'?: (props: { column: KanbanColumn<C> }) => unknown
}>()
/** The columns, each with its cards in their order. */
const model = defineModel<KanbanColumn<C>[]>({
  default: () => [],
})

const props = useDefaults(_props, 'MKanban')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: kanbanMaterial, normal: kanbanNormal })
const ui = computed(() => recipe.value({ size: props.size }))

const TAG_SIZE: Record<KanbanSize, TagSize> = {
  xs: 'xs',
  sm: 'xs',
  md: 'sm',
  lg: 'sm',
  xl: 'md',
}
const AVATAR_SIZE = {
  xs: 'xs',
  sm: 'xs',
  md: 'sm',
  lg: 'sm',
  xl: 'md',
} as const

const id = useId()
const owner = Symbol('MKanban')
const engine = useDragSort()

function field(item: unknown, name: string): unknown {
  return item !== null && typeof item === 'object'
    ? (item as Record<string, unknown>)[name]
    : undefined
}
function keyOf(card: unknown): string | number {
  const key = props.cardKey
    ? field(card, props.cardKey)
    : field(card, 'id') ?? field(card, 'key') ?? card
  return typeof key === 'number'
    ? key
    : String(key)
}
function nameOf(card: unknown): string {
  const name = props.cardLabel
    ? field(card, props.cardLabel)
    : field(card, 'title') ?? field(card, 'label') ?? field(card, 'name')
  return String(name ?? keyOf(card))
}
function locked(card: unknown): boolean {
  return !!props.disabled || field(card, 'disabled') === true
}

/** The parts of every column, then the column's own. */
function columnParts(column: KanbanColumn<C>): KanbanColumnSlots | undefined {
  return mergeUi<KanbanColumnSlots>(props.ui, column.ui)
}
/** The parts of every card, then its column's, then its own. */
function cardParts(column: KanbanColumn<C>, card: C): KanbanCardSlots | undefined {
  return mergeUi<KanbanCardSlots>(columnParts(column), card.ui)
}
function tagsOf(card: C): KanbanTag[] {
  return (card.tags ?? []).map(tag => typeof tag === 'string'
    ? { label: tag }
    : tag)
}
function avatarOf(card: C): AvatarData | undefined {
  return typeof card.avatar === 'string'
    ? { name: card.avatar }
    : card.avatar
}
function over(column: KanbanColumn<C>): boolean {
  return column.limit !== undefined && column.items.length > column.limit
}

// ---- One container per column ----

const containerId = (key: string | number) => `${id}-${String(key)}`
const areas = new Map<string | number, HTMLElement>()
const lists = new Map<string | number, HTMLElement>()
/** The new lists of the columns of a drop, until `moved` sends them out as one new `v-model`. */
const staged = new Map<string | number, C[]>()

function setArea(key: string | number, el: unknown): void {
  if (el)
    areas.set(key, el as HTMLElement)
  else
    areas.delete(key)
}
/** The `TransitionGroup` of a column: its element is the list of cards. */
function setList(key: string | number, group: unknown): void {
  if (group)
    lists.set(key, (group as { $el: HTMLElement }).$el)
  else
    lists.delete(key)
}

function columnOf(key: string | number): KanbanColumn<C> | undefined {
  return model.value.find(column => column.key === key)
}

function containerFor(key: string | number): SortContainer {
  return {
    id: containerId(key),
    group: id,
    owner,
    label: () => columnOf(key)?.title,
    name: () => String(key),
    area: () => areas.get(key),
    rows: () => lists.get(key),
    items: () => columnOf(key)?.items ?? [],
    keyOf,
    nameOf,
    locked,
    messages: () => ({
      ...SORT_MESSAGES,
      ...props.messages,
    }),
    update: (cards) => {
      staged.set(key, cards as C[])
    },
    moved: (move) => {
      model.value = model.value.map(column => staged.has(column.key)
        ? {
            ...column,
            items: staged.get(column.key)!,
          }
        : column)
      staged.clear()
      const keyOfContainer = (container: string) => model.value.find(column => containerId(column.key) === container)?.key ?? container
      emit('move', {
        card: move.item as C,
        from: {
          column: keyOfContainer(move.from.container),
          index: move.from.index,
        },
        to: {
          column: keyOfContainer(move.to.container),
          index: move.to.index,
        },
      })
    },
  }
}

const containers = new Map<string | number, { container: SortContainer, unregister: () => void }>()
function sync(): void {
  const keys = new Set(model.value.map(column => column.key))
  for (const [key, entry] of containers) {
    if (!keys.has(key)) {
      entry.unregister()
      containers.delete(key)
    }
  }
  for (const key of keys) {
    if (!containers.has(key)) {
      const container = containerFor(key)
      containers.set(key, {
        container,
        unregister: engine.register(container),
      })
    }
  }
}
onMounted(sync)
watch(() => model.value.map(column => column.key).join('\u0000'), () => {
  if (containers.size)
    sync()
})
onBeforeUnmount(() => {
  for (const entry of containers.values())
    entry.unregister()
  containers.clear()
})

/** The cards of a column as they are shown: while a card moves, with it where it would land. */
function entriesOf(column: KanbanColumn<C>): SortEntry[] {
  return engine.view(containers.get(column.key)?.container ?? containerFor(column.key))
}

const dragging = computed(() => engine.drag.value?.from.container.startsWith(`${id}-`) ?? false)
/** The copy under the pointer. */
const overlay = computed(() => {
  const current = engine.drag.value
  if (!current || current.keyboard || !current.from.container.startsWith(`${id}-`))
    return undefined
  const column = model.value.find(each => containerId(each.key) === current.from.container)
  return column
    ? { ...current, column, card: current.item as C }
    : undefined
})
const announced = computed(() => engine.announcement.value?.owner === owner
  ? engine.announcement.value.text
  : '')
const instructionsId = `${id}-instructions`

function down(event: PointerEvent, column: KanbanColumn<C>, card: C): void {
  engine.pointerDown({
    event,
    container: containerId(column.key),
    item: card,
    row: event.currentTarget as HTMLElement,
    wholeRow: true,
  })
}
function key(event: KeyboardEvent, column: KanbanColumn<C>, card: C): void {
  if (event.target !== event.currentTarget)
    return
  // Find the card where it is now: with the keyboard it may have moved to another column.
  const current = engine.drag.value
  const container = current?.keyboard && current.key === keyOf(card)
    ? current.to.container
    : containerId(column.key)
  if (engine.keyDown(event, container, card, { enterPicksUp: !props.cardClickable })) {
    event.preventDefault()
    return
  }
  if (props.cardClickable && event.key === 'Enter' && !current) {
    event.preventDefault()
    emit('cardClick', card, column)
  }
}
function click(column: KanbanColumn<C>, card: C): void {
  if (props.cardClickable && !engine.wasDragged() && !engine.drag.value)
    emit('cardClick', card, column)
}
</script>

<template>
  <div
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :role="props.label ? 'group' : undefined"
    :aria-label="props.label"
    :data-mz-motion="motionAttr"
    :data-dragging="dragging ? '' : undefined"
  >
    <section
      v-for="column in model"
      :key="String(column.key)"
      :ref="(el: unknown) => setArea(column.key, el)"
      :class="ui.column({ class: [column.color && TONE_CLASS[column.color], columnParts(column)?.column] })"
      :aria-labelledby="`${id}-${String(column.key)}-title`"
      :data-over="over(column) ? '' : undefined"
    >
      <div :class="ui.header({ class: columnParts(column)?.header })">
        <slot name="column-header" :column="column" :count="column.items.length" :over="over(column)">
          <span v-if="column.color" :class="ui.swatch({ class: columnParts(column)?.swatch })" />
          <span :id="`${id}-${String(column.key)}-title`" :class="ui.title({ class: columnParts(column)?.title })">{{ column.title }}</span>
          <span :class="ui.count({ class: columnParts(column)?.count })" :data-over="over(column) ? '' : undefined">
            {{ column.limit === undefined ? column.items.length : `${column.items.length} / ${column.limit}` }}
          </span>
        </slot>
      </div>

      <TransitionGroup
        :ref="(el: unknown) => setList(column.key, el)"
        tag="ul"
        :move-class="animationDisabled ? '' : ui.moving({ class: props.ui?.moving })"
        :class="ui.cards({ class: columnParts(column)?.cards })"
        :aria-labelledby="`${id}-${String(column.key)}-title`"
      >
        <li
          v-for="(entry, index) in entriesOf(column)"
          :key="String(entry.key)"
          :data-mz-sort-key="String(entry.key)"
          :data-mz-sort-handle="locked(entry.item) ? undefined : String(entry.key)"
          :class="ui.card({ class: cardParts(column, entry.item as C)?.card })"
          :tabindex="locked(entry.item) && !props.cardClickable ? undefined : 0"
          :aria-describedby="locked(entry.item) ? undefined : instructionsId"
          :data-placeholder="entry.placeholder ? '' : undefined"
          :data-lifted="entry.lifted ? '' : undefined"
          :data-locked="locked(entry.item) ? '' : undefined"
          @pointerdown="down($event, column, entry.item as C)"
          @keydown="key($event, column, entry.item as C)"
          @click="click(column, entry.item as C)"
          @dragstart.prevent
        >
          <slot name="card" :card="entry.item as C" :column="column" :index="index" :placeholder="entry.placeholder" :lifted="entry.lifted" :overlay="false">
            <span v-if="(entry.item as C).title" :class="ui.cardTitle({ class: cardParts(column, entry.item as C)?.cardTitle })">{{ (entry.item as C).title }}</span>
            <span v-if="(entry.item as C).description" :class="ui.cardDescription({ class: cardParts(column, entry.item as C)?.cardDescription })">{{ (entry.item as C).description }}</span>
            <div v-if="tagsOf(entry.item as C).length || (entry.item as C).avatar" :class="ui.cardFooter({ class: cardParts(column, entry.item as C)?.cardFooter })">
              <div :class="ui.cardTags({ class: cardParts(column, entry.item as C)?.cardTags })">
                <MTag
                  v-for="tag in tagsOf(entry.item as C)"
                  :key="tag.label"
                  :label="tag.label"
                  :color="tag.color"
                  :size="TAG_SIZE[props.size]"
                  :ui="forwardUi<TagSlots>(cardParts(column, entry.item as C), 'tag')"
                />
              </div>
              <MAvatar
                v-if="(entry.item as C).avatar"
                v-bind="avatarOf(entry.item as C)"
                :size="AVATAR_SIZE[props.size]"
                :ui="forwardUi<AvatarSlots>(cardParts(column, entry.item as C), 'avatar')"
              />
            </div>
          </slot>
          <span v-if="entry.placeholder" :class="ui.indicator({ class: cardParts(column, entry.item as C)?.indicator })" />
        </li>
        <li v-if="!entriesOf(column).length" key="mz-empty" :class="ui.empty({ class: columnParts(column)?.empty })">
          <slot name="empty" :column="column">
            {{ props.emptyText }}
          </slot>
        </li>
      </TransitionGroup>

      <div v-if="$slots['column-footer']" :class="ui.footer({ class: columnParts(column)?.footer })">
        <slot name="column-footer" :column="column" />
      </div>
    </section>

    <span :id="instructionsId" class="sr-only">{{ props.instructions }}</span>
    <span class="sr-only" aria-live="assertive" aria-atomic="true">{{ announced }}</span>

    <Portal v-if="overlay" :animation-disabled="animationDisabled">
      <div
        aria-hidden="true"
        :class="ui.card({ class: [cardParts(overlay.column, overlay.card)?.card, ui.overlay({ class: props.ui?.overlay })] })"
        :style="{ width: `${overlay.width}px`, height: `${overlay.height}px`, transform: `translate(${overlay.x}px, ${overlay.y}px)` }"
      >
        <slot name="card" :card="overlay.card" :column="overlay.column" :index="overlay.to.index" :placeholder="false" :lifted="true" :overlay="true">
          <span v-if="overlay.card.title" :class="ui.cardTitle({ class: cardParts(overlay.column, overlay.card)?.cardTitle })">{{ overlay.card.title }}</span>
          <span v-if="overlay.card.description" :class="ui.cardDescription({ class: cardParts(overlay.column, overlay.card)?.cardDescription })">{{ overlay.card.description }}</span>
          <div v-if="tagsOf(overlay.card).length || overlay.card.avatar" :class="ui.cardFooter({ class: cardParts(overlay.column, overlay.card)?.cardFooter })">
            <div :class="ui.cardTags({ class: cardParts(overlay.column, overlay.card)?.cardTags })">
              <MTag
                v-for="tag in tagsOf(overlay.card)"
                :key="tag.label"
                :label="tag.label"
                :color="tag.color"
                :size="TAG_SIZE[props.size]"
                :ui="forwardUi<TagSlots>(cardParts(overlay.column, overlay.card), 'tag')"
              />
            </div>
            <MAvatar
              v-if="overlay.card.avatar"
              v-bind="avatarOf(overlay.card)"
              :size="AVATAR_SIZE[props.size]"
              :ui="forwardUi<AvatarSlots>(cardParts(overlay.column, overlay.card), 'avatar')"
            />
          </div>
        </slot>
      </div>
    </Portal>
  </div>
</template>
