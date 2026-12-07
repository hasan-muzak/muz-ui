<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { PopoverSlots } from '../popover/popover'
import type { TagSlots } from '../tag/tag'
import type { FilterDefinition, FilterEditorSlots, FiltersProps, FilterValues } from './filters'
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { appliedFilters, cleanFilterValues, cloneFilterValue, defaultFilterValues, isFilterActive } from '../../utils/filters'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MPopover from '../popover/Popover.vue'
import MTag from '../tag/Tag.vue'
import FilterEditor from './FilterEditor.vue'
import { filtersMaterial } from './filters.material'
import { filtersNormal } from './filters.normal'

const _props = withDefaults(defineProps<FiltersProps>(), {
  mode: 'apply',
  label: 'Filters',
  applyLabel: 'Apply',
  resetLabel: 'Reset',
  resetAllLabel: 'Reset all',
  clearAllLabel: 'Clear all',
  removeLabel: 'Remove filter',
  yesLabel: 'Yes',
  rangeLabels: () => ['Minimum', 'Maximum'],
  disableAnimation: undefined,
})
defineSlots<{
  /** The control of a `custom` filter, or another one for any filter, such as `#filter-owner`. Call `update` with its new value. */
  [filter: `filter-${string}`]: ((props: { value: unknown, update: (value: unknown) => void, definition: FilterDefinition }) => unknown) | undefined
}>()
/** The values of the filters that are set, by key. */
const model = defineModel<FilterValues>({
  default: () => ({}),
})

const props = useDefaults(_props, 'MFilters')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const context = useMuzContext()
const recipe = useThemeRecipe({ material: filtersMaterial, normal: filtersNormal })
const ui = computed(() => recipe.value())
const part = (name: keyof NonNullable<FiltersProps['ui']>) => props.ui?.[name]
/** The parts of a component inside, under a prefix; without its root when this one's part of that name is its class. */
function inner<S extends object>(prefix: string, ownRoot = false): S | undefined {
  const forwarded = forwardUi<S>(props.ui, prefix)
  return ownRoot
    ? { ...forwarded, root: undefined } as S
    : forwarded
}
const panelUi = computed(() => inner<PopoverSlots>('panel'))
const tagPopoverUi = computed(() => inner<PopoverSlots>('tagPopover'))
const triggerUi = computed(() => inner<ButtonSlots>('trigger', true))
const resetUi = computed(() => inner<ButtonSlots>('reset', true))
const clearUi = computed(() => inner<ButtonSlots>('clear', true))
const footerResetUi = computed(() => inner<ButtonSlots>('footerReset'))
const footerApplyUi = computed(() => inner<ButtonSlots>('footerApply'))
const tagResetUi = computed(() => inner<ButtonSlots>('tagReset'))
const tagApplyUi = computed(() => inner<ButtonSlots>('tagApply'))
const chipUi = computed(() => inner<TagSlots>('chip', true))
const addUi = computed(() => inner<TagSlots>('add', true))
const editorUi = computed(() => inner<FilterEditorSlots>('editor', true))
const id = useId()
const root = useTemplateRef<HTMLElement>('root')

const textOptions = computed(() => ({ locale: context.locale.value, yesLabel: props.yesLabel }))
const applied = computed(() => appliedFilters(props.filters, model.value, textOptions.value))
const appliedByKey = computed(() => new Map(applied.value.map(filter => [filter.key, filter])))
/** In the order of the definitions: a tag for each that is set, and one that adds a pinned one that is not. */
const chips = computed(() => props.filters
  .filter(definition => appliedByKey.value.has(definition.key) || definition.pinned)
  .map(definition => ({
    definition,
    applied: appliedByKey.value.get(definition.key),
  })))

/**
 * What is being chosen. With `apply` it becomes the value on Apply and is forgotten on close;
 * with `instant` every change is the value at once.
 */
const draft = ref<FilterValues>({})
const panelOpen = ref(false)
const chipOpen = ref(false)
const chipAnchor = ref<Element | null>(null)
const editingKey = ref<string>()
const editing = computed(() => props.filters.find(definition => definition.key === editingKey.value))

/** Sections of a collapsible panel that are open. */
const expanded = ref(new Set<string>())

function begin(): void {
  draft.value = cloneFilterValue(model.value)
}

function onPanelOpen(open: boolean): void {
  if (open) {
    begin()
    expanded.value = new Set(props.filters
      .filter((definition, index) => isFilterActive(definition, draft.value[definition.key]) || (index === 0 && !applied.value.length))
      .map(definition => definition.key))
  }
  panelOpen.value = open
}

function openChip(key: string, event: MouseEvent): void {
  begin()
  editingKey.value = key
  chipAnchor.value = event.currentTarget as Element
  chipOpen.value = true
}

function commit(values: FilterValues): void {
  model.value = cleanFilterValues(values)
}

function set(key: string, value: unknown): void {
  draft.value = { ...draft.value, [key]: value }
  if (props.mode === 'instant')
    commit(draft.value)
}

/** Back to its default, or to nothing. */
function resetOne(definition: FilterDefinition): void {
  set(definition.key, definition.default === undefined
    ? undefined
    : cloneFilterValue(definition.default))
}
function resetAll(): void {
  draft.value = defaultFilterValues(props.filters)
  if (props.mode === 'instant')
    commit(draft.value)
}
function apply(close: () => void): void {
  commit(draft.value)
  close()
}

/** A tag's remove button. Focus goes to the next tag, or to the trigger after the last one. */
function remove(definition: FilterDefinition): void {
  const values = { ...model.value }
  if (definition.default === undefined)
    delete values[definition.key]
  else
    values[definition.key] = cloneFilterValue(definition.default)
  commit(values)
  keepFocus()
}
function clearAll(): void {
  commit(defaultFilterValues(props.filters))
  keepFocus()
}
function keepFocus(): void {
  nextTick(() => {
    const active = document.activeElement
    if (!active || active === document.body)
      root.value?.querySelector<HTMLElement>('[data-mz-filters-trigger]')?.focus()
  })
}

function toggle(key: string): void {
  const next = new Set(expanded.value)
  if (next.has(key))
    next.delete(key)
  else
    next.add(key)
  expanded.value = next
}
const isOpen = (key: string): boolean => !props.collapsible || expanded.value.has(key)
/** How many of a list are chosen, beside its title. */
function chosen(definition: FilterDefinition): number {
  const value = draft.value[definition.key]
  return definition.type === 'multiselect' && Array.isArray(value)
    ? value.length
    : 0
}

const count = computed(() => applied.value.length)
const announcement = computed(() => {
  if (props.results === undefined)
    return ''
  if (props.resultsText)
    return props.resultsText(props.results)
  return props.results === 1
    ? '1 result'
    : `${props.results === 0
      ? 'No'
      : props.results.toLocaleString(context.locale.value)} results`
})
</script>

<template>
  <div ref="root" :class="ui.root({ class: [part('root'), props.class] })" :data-mz-motion="motionAttr">
    <MPopover
      :open="panelOpen"
      :ui="panelUi"
      :title="props.label"
      size="md"
      align="start"
      closable
      :disable-animation="animationDisabled"
      @update:open="onPanelOpen"
    >
      <template #trigger>
        <MButton
          variant="outlined"
          size="xs"
          icon="filter_list"
          :disabled="props.disabled"
          :aria-label="count ? `${props.label}, ${count}` : undefined"
          :disable-animation="animationDisabled"
          :class="ui.trigger({ class: part('trigger') })"
          :ui="triggerUi"
          data-mz-filters-trigger
        >
          {{ props.label }}
          <span v-if="count" aria-hidden="true" :class="ui.count({ class: part('count') })"><span :class="ui.countText({ class: part('countText') })">{{ count }}</span></span>
        </MButton>
      </template>

      <div :class="ui.sections({ class: part('sections') })">
        <section
          v-for="definition in props.filters"
          :key="definition.key"
          :class="ui.section({ class: part('section') })"
          :aria-labelledby="`${id}-${definition.key}`"
        >
          <div :class="ui.sectionHeader({ class: part('sectionHeader') })">
            <h3 :id="`${id}-${definition.key}`" :class="ui.sectionTitle({ class: part('sectionTitle') })">
              <button
                v-if="props.collapsible"
                type="button"
                :aria-expanded="isOpen(definition.key)"
                :aria-controls="`${id}-${definition.key}-body`"
                :class="ui.toggle({ class: part('toggle') })"
                @click="toggle(definition.key)"
              >
                <span :class="ui.sectionLabel({ class: part('sectionLabel') })">{{ definition.label }}</span>
                <span v-if="chosen(definition)" :class="ui.sectionCount({ class: part('sectionCount') })"><span :class="ui.sectionCountText({ class: part('sectionCountText') })">{{ chosen(definition) }}</span></span>
                <MIcon :name="isOpen(definition.key) ? 'expand_less' : 'expand_more'" :class="ui.toggleIcon({ class: part('toggleIcon') })" />
              </button>
              <template v-else>
                <span :class="ui.sectionLabel({ class: part('sectionLabel') })">{{ definition.label }}</span>
                <span v-if="chosen(definition)" :class="ui.sectionCount({ class: part('sectionCount') })"><span :class="ui.sectionCountText({ class: part('sectionCountText') })">{{ chosen(definition) }}</span></span>
              </template>
            </h3>
            <MButton
              v-if="isFilterActive(definition, draft[definition.key])"
              variant="text"
              size="xs"
              :aria-label="`${props.resetLabel} ${definition.label}`"
              :disable-animation="animationDisabled"
              :class="ui.reset({ class: part('reset') })"
              :ui="resetUi"
              @click="resetOne(definition)"
            >
              {{ props.resetLabel }}
            </MButton>
          </div>
          <div v-show="isOpen(definition.key)" :id="`${id}-${definition.key}-body`" :class="ui.editor({ class: part('editor') })">
            <p v-if="definition.description" :class="ui.sectionDescription({ class: part('sectionDescription') })">
              {{ definition.description }}
            </p>
            <slot :name="`filter-${definition.key}`" :value="draft[definition.key]" :update="(value: unknown) => set(definition.key, value)" :definition="definition">
              <FilterEditor
                :definition="definition"
                :value="draft[definition.key]"
                :range-labels="props.rangeLabels"
                :disable-animation="animationDisabled"
                :ui="editorUi"
                @update="set(definition.key, $event)"
              />
            </slot>
          </div>
        </section>
      </div>

      <template #actions="{ close }">
        <MButton variant="text" :disable-animation="animationDisabled" :ui="footerResetUi" @click="resetAll">
          {{ props.resetAllLabel }}
        </MButton>
        <MButton v-if="props.mode === 'apply'" variant="filled" :disable-animation="animationDisabled" :ui="footerApplyUi" @click="apply(close)">
          {{ props.applyLabel }}
        </MButton>
      </template>
    </MPopover>

    <template v-if="!props.hideChips">
      <MTag
        v-for="chip in chips"
        :key="chip.definition.key"
        as="button"
        size="lg"
        :variant="chip.applied ? 'tonal' : 'outlined'"
        :name="chip.applied ? chip.definition.label : undefined"
        :label="chip.applied ? chip.applied.text : chip.definition.label"
        :icon="chip.applied ? undefined : 'add'"
        :title="chip.applied ? `${chip.definition.label}: ${chip.applied.fullText}` : undefined"
        :removable="!!chip.applied"
        :remove-label="props.removeLabel"
        :disabled="props.disabled"
        :disable-animation="animationDisabled"
        aria-haspopup="dialog"
        :class="chip.applied ? ui.chip({ class: part('chip') }) : ui.add({ class: part('add') })"
        :ui="chip.applied ? chipUi : addUi"
        @click="openChip(chip.definition.key, $event)"
        @remove="remove(chip.definition)"
      />
      <MButton
        v-if="count"
        variant="text"
        size="xs"
        :disabled="props.disabled"
        :disable-animation="animationDisabled"
        :class="ui.clear({ class: part('clear') })"
        :ui="clearUi"
        @click="clearAll"
      >
        {{ props.clearAllLabel }}
      </MButton>
    </template>

    <MPopover
      v-model:open="chipOpen"
      :anchor="chipAnchor"
      :ui="tagPopoverUi"
      :title="editing?.label"
      size="sm"
      align="start"
      :disable-animation="animationDisabled"
    >
      <template v-if="editing">
        <p v-if="editing.description" :class="ui.sectionDescription({ class: part('sectionDescription') })">
          {{ editing.description }}
        </p>
        <slot :name="`filter-${editing.key}`" :value="draft[editing.key]" :update="(value: unknown) => set(editing!.key, value)" :definition="editing">
          <FilterEditor
            :definition="editing"
            :value="draft[editing.key]"
            :range-labels="props.rangeLabels"
            :disable-animation="animationDisabled"
            :ui="editorUi"
            @update="set(editing!.key, $event)"
          />
        </slot>
      </template>
      <template #actions="{ close }">
        <MButton v-if="editing && isFilterActive(editing, draft[editing.key])" variant="text" :disable-animation="animationDisabled" :ui="tagResetUi" @click="resetOne(editing)">
          {{ props.resetLabel }}
        </MButton>
        <MButton v-if="props.mode === 'apply'" variant="filled" :disable-animation="animationDisabled" :ui="tagApplyUi" @click="apply(close)">
          {{ props.applyLabel }}
        </MButton>
      </template>
    </MPopover>

    <span role="status" class="sr-only">{{ announcement }}</span>
  </div>
</template>
