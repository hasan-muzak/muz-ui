<script setup lang="ts">
import type { VNodeChild } from 'vue'
import type { AvatarSlots } from '../components/avatar/avatar'
import type { HighlightSlots } from '../components/highlight/highlight'
import type { RippleSlots } from '../components/ripple/ripple'
import type { SelectOption } from '../components/select/select'
import type { Picker, PickerRow, PickerSettings } from './usePicker'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { computed, nextTick, onMounted, useTemplateRef, watch } from 'vue'
import { partAvatarProps } from '../components/avatar/avatar'
import MAvatar from '../components/avatar/Avatar.vue'
import MHighlight from '../components/highlight/Highlight.vue'
import MIcon from '../components/icon/Icon.vue'
import { listMaterial } from '../components/list/list.material'
import { listNormal } from '../components/list/list.normal'
import MRipple from '../components/ripple/Ripple.vue'
import { selectMaterial } from '../components/select/select.material'
import { selectNormal } from '../components/select/select.normal'
import { useMuzContext } from '../composables/useMuz'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { baseTheme } from '../utils/themes'
import { TONE_CLASS } from '../utils/tone'
import { forwardUi } from '../utils/ui'
import { labelOf } from './usePicker'

/** The options in the panel. Only those that can be seen are in the page when there are many. Not exported. */
const { id, picker, settings, search, searchable, viewportClass, still } = defineProps<{
  id: string
  picker: Picker
  settings: PickerSettings
  search: string
  searchable: boolean
  viewportClass: string
  labelledBy?: string
  label?: string
  still: boolean
}>()
defineSlots<{
  option?: (props: { option: SelectOption, selected: boolean, active: boolean, search: string }) => VNodeChild
  empty?: (props: { search: string }) => VNodeChild
}>()

/** Up to here the browser is faster without us, and what is not in view can be found by its search. */
const MANY = 100

const context = useMuzContext()
const list = useThemeRecipe({ material: listMaterial, normal: listNormal })
const select = useThemeRecipe({ material: selectMaterial, normal: selectNormal })
/** The rows are a step up from the field below `md`, so they are not smaller than the box that opened them. */
const ROW_SIZE = {
  xs: 'sm',
  sm: 'md',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
} as const
const rowSize = computed(() => ROW_SIZE[settings.size ?? 'md'])
const ui = computed(() => list.value({
  kind: 'menu',
  variant: baseTheme(context.theme.value) === 'material'
    ? 'flush'
    : 'inset',
  size: rowSize.value,
}))
const parts = computed(() => select.value({ size: rowSize.value }))
// The pictures' and the marks' parts. The pictures' root is the row's `avatar`, given as their class.
const optionRippleUi = computed(() => forwardUi<RippleSlots>(settings.ui, 'optionRipple'))
const avatarUi = computed(() => ({
  ...forwardUi<AvatarSlots>(settings.ui, 'optionAvatar'),
  root: undefined,
}))
const highlightUi = computed(() => ({
  ...forwardUi<HighlightSlots>(settings.ui, 'highlight'),
  root: undefined,
}))
const { rows, activeIndex, activeBy, chosen, allState, found } = picker

const viewport = useTemplateRef<HTMLElement>('viewport')
const isVirtual = computed(() => rows.value.length > MANY)
const HEIGHTS = {
  xs: 24,
  sm: 28,
  md: 44,
  lg: 44,
  xl: 56,
}
function estimate(row: PickerRow): number {
  if (row.type === 'divider')
    return 9
  return HEIGHTS[rowSize.value] + (row.type === 'option' && row.option.description
    ? 16
    : 0)
}
const virtualizer = useVirtualizer<HTMLElement, HTMLElement>(computed(() => {
  const all = rows.value
  return {
    count: isVirtual.value
      ? all.length
      : 0,
    getScrollElement: () => viewport.value,
    estimateSize: index => estimate(all[index]!),
    getItemKey: index => all[index]!.key,
    overscan: 8,
    // The space around the rows
    scrollPaddingStart: 4,
    scrollPaddingEnd: 4,
  }
}))
const shown = computed(() => {
  if (!isVirtual.value) {
    return {
      style: undefined,
      rows: rows.value.map((row, index) => ({ row, index })),
    }
  }
  const items = virtualizer.value.getVirtualItems()
  return {
    // No elements above and below for the space: while Vue changes the rows the list would
    // be short for a moment, and the browser would scroll back.
    style: {
      height: `${virtualizer.value.getTotalSize()}px`,
      paddingTop: `${items[0]?.start ?? 0}px`,
    },
    // The rows can have changed since they were measured.
    rows: items.flatMap(({ index }) => rows.value[index]
      ? [
          { row: rows.value[index], index },
        ]
      : []),
  }
})
function measure(el: unknown): void {
  if (isVirtual.value)
    virtualizer.value.measureElement(el as HTMLElement | null)
}

function scrollToActive(align: 'auto' | 'center'): void {
  const el = viewport.value
  const index = activeIndex.value
  if (!el)
    return
  if (index < 0) {
    el.scrollTop = 0
    return
  }
  if (isVirtual.value) {
    virtualizer.value.scrollToIndex(index, { align })
    return
  }
  const row = el.querySelector<HTMLElement>(`[data-index="${index}"]`)
  if (!row)
    return
  const top = row.offsetTop
  const bottom = top + row.offsetHeight
  if (align === 'center')
    el.scrollTop = top - (el.clientHeight - row.offsetHeight) / 2
  else if (top - 4 < el.scrollTop || index === 0)
    el.scrollTop = top - 4
  else if (bottom + 4 > el.scrollTop + el.clientHeight)
    el.scrollTop = bottom + 4 - el.clientHeight
}
onMounted(async () => {
  // The virtualizer finds its element after this.
  if (isVirtual.value)
    await nextTick()
  scrollToActive('center')
})
watch([
  activeIndex,
  () => search,
], () => {
  if (activeBy.value !== 'pointer')
    scrollToActive('auto')
}, { flush: 'post' })

function onPointermove(event: PointerEvent, index: number): void {
  if (event.pointerType !== 'touch' && activeIndex.value !== index)
    picker.activate(index, 'pointer')
}
function isSelected(row: PickerRow): boolean {
  return row.type === 'option' && chosen.value.has(row.option.value)
}
function checkIcon(row: PickerRow): string {
  const state = row.type === 'all'
    ? allState.value
    : isSelected(row)
  return state === 'some'
    ? 'indeterminate_check_box'
    : state
      ? 'check_box'
      : 'check_box_outline_blank'
}
</script>

<template>
  <!-- The field keeps focus. -->
  <div ref="viewport" data-mz-viewport :class="viewportClass" @mousedown.prevent>
    <div
      :id="`${id}-list`"
      role="listbox"
      :aria-label="label"
      :aria-labelledby="labelledBy"
      :aria-multiselectable="settings.multiple ? 'true' : undefined"
      :aria-busy="settings.loading ? 'true' : undefined"
      :style="shown.style"
      :class="parts.listbox({ class: settings.ui?.listbox })"
    >
      <template v-for="{ row, index } in shown.rows" :key="row.key">
        <div v-if="row.type === 'divider'" :ref="measure" role="presentation" :data-index="index" :class="parts.dividerRow({ class: settings.ui?.dividerRow })">
          <div :class="parts.divider({ class: settings.ui?.divider })" />
        </div>
        <div v-else-if="row.type === 'group'" :id="`${id}-${row.key}`" :ref="measure" role="presentation" :data-index="index" :class="parts.group({ class: settings.ui?.group })">
          {{ row.label }}
        </div>
        <div
          v-else
          :ref="measure"
          role="presentation"
          :data-index="index"
          :data-active="!settings.multiple && isSelected(row) ? '' : undefined"
          :data-disabled="row.type === 'option' && row.disabled ? '' : undefined"
          :class="ui.row({ class: [TONE_CLASS[(row.type === 'option' && row.option.color) || settings.color || 'primary'], parts.option(), settings.ui?.option] })"
        >
          <div
            :id="`${id}-${index}`"
            role="option"
            :aria-selected="row.type === 'all' ? allState === true : isSelected(row)"
            :aria-disabled="row.type === 'option' && row.disabled ? 'true' : undefined"
            :aria-posinset="row.type === 'option' ? row.position : undefined"
            :aria-setsize="row.type === 'option' ? found.length : undefined"
            :aria-describedby="row.type === 'option' && row.group && !isVirtual ? `${id}-${row.group}` : undefined"
            :data-highlighted="activeIndex === index ? '' : undefined"
            :data-disabled="row.type === 'option' && row.disabled ? '' : undefined"
            :class="ui.action({ class: settings.ui?.optionAction })"
            @pointermove="onPointermove($event, index)"
            @click="picker.choose(row)"
          >
            <MRipple v-if="!(row.type === 'option' && row.disabled)" :disable-animation="still" :ui="optionRippleUi" />
            <span v-if="row.type === 'add'" :class="ui.leading({ class: settings.ui?.optionLeading })">
              <MIcon name="add" :class="ui.icon({ class: settings.ui?.optionIcon })" />
            </span>
            <span v-else-if="settings.multiple" :class="ui.leading({ class: settings.ui?.optionLeading })">
              <MIcon :name="checkIcon(row)" :fill="checkIcon(row) !== 'check_box_outline_blank'" :class="parts.box({ checked: checkIcon(row) !== 'check_box_outline_blank', class: settings.ui?.box })" />
            </span>
            <span v-if="row.type === 'option' && (row.option.avatar || row.option.icon)" :class="ui.leading({ class: settings.ui?.optionLeading })">
              <MAvatar v-if="row.option.avatar" v-bind="partAvatarProps(row.option.avatar, row.label)" :class="ui.avatar({ class: settings.ui?.optionAvatar })" :ui="avatarUi" />
              <MIcon v-else :name="row.option.icon!" :class="ui.icon({ class: settings.ui?.optionIcon })" />
            </span>
            <slot v-if="row.type === 'option'" name="option" :option="row.option" :selected="isSelected(row)" :active="activeIndex === index" :search="search">
              <span :class="ui.text({ class: settings.ui?.optionText })">
                <span :class="ui.title({ class: settings.ui?.optionTitle })"><MHighlight v-if="searchable" :text="labelOf(row.option)" :query="search" :class="settings.ui?.highlight" :ui="highlightUi" /><template v-else>{{ row.label }}</template></span>
                <span v-if="row.option.description" :class="ui.description({ class: settings.ui?.optionDescription })"><MHighlight v-if="searchable" :text="row.option.description" :query="search" :class="settings.ui?.highlight" :ui="highlightUi" /><template v-else>{{ row.option.description }}</template></span>
              </span>
              <span v-if="row.option.trailing !== undefined" :class="ui.trailing({ class: settings.ui?.optionTrailing })">{{ row.option.trailing }}</span>
            </slot>
            <span v-else :class="ui.text({ class: settings.ui?.optionText })"><span :class="ui.title({ class: settings.ui?.optionTitle })">{{ row.label }}</span></span>
            <span v-if="!settings.multiple" :class="ui.check({ class: settings.ui?.optionCheck })">
              <MIcon v-if="isSelected(row)" name="check" :class="settings.ui?.optionCheckIcon" />
            </span>
          </div>
        </div>
      </template>
    </div>
    <div v-if="!found.length" role="status" :class="parts.empty({ class: settings.ui?.empty })">
      <template v-if="settings.loading">
        {{ settings.loadingText }}
      </template>
      <slot v-else name="empty" :search="search">
        {{ settings.emptyText }}
      </slot>
    </div>
  </div>
</template>
