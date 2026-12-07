<script setup lang="ts">
import type { CommandEntry } from '../../utils/command'
import type { AvatarSlots } from '../avatar/avatar'
import type { BadgeSlots } from '../badge/badge'
import type { ButtonSlots } from '../button/button'
import type { ChoiceGroupSlots } from '../choice/choice'
import type { DialogCloseEvent, DialogSlots } from '../dialog/dialog'
import type { EmptyStateSlots } from '../empty-state/empty-state'
import type { HighlightSlots } from '../highlight/highlight'
import type { KbdSlots } from '../kbd/kbd'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { RippleSlots } from '../ripple/ripple'
import type { CommandCenterProps, CommandGroup, CommandItem, CommandValue } from './command-center'
import { createReusableTemplate, useEventListener } from '@vueuse/core'
import { computed, nextTick, ref, useId, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLinkResolver } from '../../internal/useLink'
import { commandCounts, commandSections, filterOf, pageGroups } from '../../utils/command'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import { partAvatarProps } from '../avatar/avatar'
import MAvatar from '../avatar/Avatar.vue'
import MBadge from '../badge/Badge.vue'
import MButton from '../button/Button.vue'
import MChipGroup from '../chip/ChipGroup.vue'
import MDialog from '../dialog/Dialog.vue'
import MEmptyState from '../empty-state/EmptyState.vue'
import MHighlight from '../highlight/Highlight.vue'
import MIcon from '../icon/Icon.vue'
import MKbd from '../kbd/Kbd.vue'
import { listMaterial } from '../list/list.material'
import { listNormal } from '../list/list.normal'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MRipple from '../ripple/Ripple.vue'
import { commandCenterMaterial } from './command-center.material'
import { commandCenterNormal } from './command-center.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CommandCenterProps>(), {
  shortcut: 'mod+k',
  size: 'lg',
  color: 'primary',
  placeholder: 'Search or jump to',
  label: 'Command center',
  emptyText: 'No results',
  emptyDescription: 'Try other words, or fewer of them.',
  allLabel: 'All',
  moreLabel: 'See all {count}',
  backLabel: 'Back',
  clearLabel: 'Clear',
  loadingLabel: 'Loading',
  hints: true,
  navigateLabel: 'Navigate',
  selectLabel: 'Select',
  closeLabel: 'Close',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Something was chosen. Not one that opens a page. */
  select: [item: CommandItem]
}>()
defineSlots<{
  /** A button that opens it. It stays where it is written. */
  trigger?: () => unknown
  /** Above the results, such as cards of recent meetings. Receives `search`. */
  before?: (props: { search: string }) => unknown
  /** Replaces what is in a row. Receives `item`, `active` and `search`. */
  item?: (props: { item: CommandItem, active: boolean, search: string }) => unknown
  /** Replaces the text without results. Receives `search`. */
  empty?: (props: { search: string }) => unknown
  /** At the end of the bottom line, such as a link to help. */
  footer?: () => unknown
}>()
/** It is shown. Works without `v-model:open` too, with the `trigger` slot or the shortcut. */
const open = defineModel<boolean>('open', { default: false })
/** What is typed. */
const search = defineModel<string>('search', { default: '' })
/** The group chosen among the filters, by its `value` or `label`. `null` for all. */
const scope = defineModel<CommandValue | null>('scope', { default: null })

const props = useDefaults(_props, 'MCommandCenter')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: commandCenterMaterial, normal: commandCenterNormal })
const listRecipe = useThemeRecipe({ material: listMaterial, normal: listNormal })
const wentBack = ref(false)
const ui = computed(() => recipe.value({ inline: !!props.inline, columns: !!props.columns, size: props.size }))
// Its rows are a menu's, at the size of every other control.
const list = computed(() => listRecipe.value({ kind: 'menu', variant: 'inset', size: 'md' }))
const part = (name: keyof NonNullable<CommandCenterProps['ui']>) => props.ui?.[name]
/** The parts of a component inside, under its prefix. `root` goes when a part of this one already styles it. */
function inner<S extends object>(prefix: string, ownRoot = true): S | undefined {
  const found = forwardUi<S>(props.ui, prefix)
  return ownRoot && found
    ? { ...found, root: undefined }
    : found
}
const backUi = computed(() => inner<ButtonSlots>('back'))
const closeUi = computed(() => inner<ButtonSlots>('close'))
const clearUi = computed(() => inner<ButtonSlots>('clear', false))
const progressUi = computed(() => inner<ProgressBarSlots>('progress'))
const chipGroupUi = computed(() => inner<ChoiceGroupSlots>('chipGroup', false))
const chipBadgeUi = computed(() => inner<BadgeSlots>('chipBadge', false))
const itemAvatarUi = computed(() => inner<AvatarSlots>('itemAvatar'))
const tileAvatarUi = computed(() => inner<AvatarSlots>('tileAvatar', false))
const tileRippleUi = computed(() => inner<RippleSlots>('tileRipple', false))
const itemRippleUi = computed(() => inner<RippleSlots>('itemRipple', false))
const itemBadgeUi = computed(() => inner<BadgeSlots>('itemBadge', false))
const itemKbdUi = computed(() => inner<KbdSlots>('itemKbd', false))
const hintKbdUi = computed(() => inner<KbdSlots>('hintKbd', false))
const highlightUi = computed(() => inner<HighlightSlots>('itemHighlight', false))
const emptyStateUi = computed(() => inner<EmptyStateSlots>('emptyState'))
const dialogUi = computed((): DialogSlots => {
  const own = forwardUi<DialogSlots>(props.ui, 'dialog')
  return {
    ...own,
    header: ui.value.dialogHeader({ class: own?.header }),
    body: ui.value.dialogBody({ class: own?.body }),
  }
})
const id = useId()

// ── Pages ─────────────────────────────────────────────────────────────────────────────────

interface Page { label?: string, groups: CommandGroup[], placeholder?: string }
/** The pages opened, the last on top. The first page is the groups themselves. */
const pages = ref<Page[]>([])
const page = computed(() => pages.value.at(-1))
const groups = computed<CommandGroup[]>(() => page.value?.groups ?? [
  ...props.groups ?? [],
  ...props.items?.length
    ? [
        { items: props.items },
      ]
    : [],
])

const input = useTemplateRef<HTMLInputElement>('input')
function focusInput(): void {
  nextTick(() => input.value?.focus())
}
function openPage(next: Page): void {
  wentBack.value = false
  pages.value = [...pages.value, next]
  search.value = ''
  focusInput()
}
function back(): void {
  wentBack.value = true
  pages.value = pages.value.slice(0, -1)
  search.value = ''
  focusInput()
}

// ── Results ───────────────────────────────────────────────────────────────────────────────

/** Filters are for the groups of the first page; a page of an item has its own. */
const filtering = computed(() => !!props.filters && !page.value)
// A value no group is likely to have: the chips cannot hold `null`.
const ALL = 'mz-all'
const filterGroups = computed(() => filtering.value
  ? groups.value.filter(group => !group.idle && filterOf(group) !== undefined)
  : [])
const counts = computed(() => search.value.trim() && !props.ignoreFilter
  ? commandCounts(filterGroups.value, search.value)
  : undefined)
const filterOptions = computed<{ value: CommandValue, label: string, icon?: string }[]>(() => [
  { value: ALL, label: props.allLabel },
  ...filterGroups.value.map(group => ({
    value: filterOf(group)!,
    label: group.label ?? String(group.value),
    icon: group.icon,
  })),
])
const chosenScope = computed<CommandValue>({
  get: () => filtering.value && scope.value !== null
    ? scope.value
    : ALL,
  set: (value) => {
    scope.value = value === ALL
      ? null
      : value
  },
})
function countOf(value: CommandValue): number | undefined {
  return value === ALL
    ? undefined
    : counts.value?.get(value)
}

const sections = computed(() => {
  let index = 0
  return commandSections(groups.value, {
    search: search.value,
    scope: filtering.value ? scope.value : null,
    ignoreFilter: props.ignoreFilter,
  }).map(section => ({
    ...section,
    rows: section.entries.map(entry => ({ entry, index: index++ })),
  }))
})
const entries = computed(() => sections.value.flatMap(section => section.entries))
const typed = computed(() => search.value.trim() !== '')
const query = computed(() => props.ignoreFilter ? '' : search.value)
const isDisabled = (entry: CommandEntry | undefined): boolean => !entry || (entry.type === 'item' && !!entry.item.disabled)

// ── Highlight ─────────────────────────────────────────────────────────────────────────────

/** The row that Enter chooses. Focus stays in the search, which points at it. */
const active = ref(0)
const optionId = (index: number): string => `${id}-${index}`
const results = useTemplateRef<HTMLElement>('results')
watch(entries, (now) => {
  const first = now.findIndex(entry => !isDisabled(entry))
  active.value = Math.max(first, 0)
  results.value?.scrollTo({ top: 0 })
})
function move(by: number): void {
  const count = entries.value.length
  if (!count)
    return
  let next = active.value
  for (let step = 0; step < count; step++) {
    next = (next + by + count) % count
    if (!isDisabled(entries.value[next]))
      break
  }
  active.value = next
  nextTick(() => results.value?.querySelector(`#${CSS.escape(optionId(next))}`)?.scrollIntoView({ block: 'nearest' }))
}
function hover(index: number): void {
  if (!isDisabled(entries.value[index]))
    active.value = index
}

// ── Choosing ──────────────────────────────────────────────────────────────────────────────

const hasPage = (item: CommandItem): boolean => !!item.items?.length || !!item.groups?.length
const isLink = (item: CommandItem): boolean => !item.disabled && !hasPage(item) && (item.to !== undefined || item.href !== undefined)
function choose(entry: CommandEntry | undefined): void {
  if (!entry || isDisabled(entry))
    return
  if (entry.type === 'more') {
    openPage({
      label: entry.group.label,
      groups: [
        { ...entry.group, label: undefined, max: undefined },
      ],
    })
    return
  }
  const { item } = entry
  if (hasPage(item)) {
    openPage({
      label: item.label,
      groups: pageGroups(item),
      placeholder: item.placeholder,
    })
    return
  }
  item.onSelect?.()
  emit('select', item)
  if (!item.keepOpen && !props.inline)
    open.value = false
}
function onKeydown(event: KeyboardEvent): void {
  if (event.isComposing)
    return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
      event.preventDefault()
      move(event.key === 'ArrowDown'
        ? 1
        : -1)
      break
    case 'Enter': {
      event.preventDefault()
      const entry = entries.value[active.value]
      // A link follows itself, through the router too.
      if (entry?.type === 'item' && isLink(entry.item))
        results.value?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active.value))}`)?.click()
      else
        choose(entry)
      break
    }
    case 'Backspace':
      if (!search.value && pages.value.length) {
        event.preventDefault()
        back()
      }
      break
    case 'Escape':
      // In a dialog the dialog hears it first; on the page it goes back, then clears.
      if (props.inline && (pages.value.length || search.value)) {
        event.preventDefault()
        pages.value.length
          ? back()
          : (search.value = '')
      }
      break
  }
}
/** Escape goes back from a page before it closes. */
function onDialogClose(event: DialogCloseEvent): void {
  if (event.detail.reason === 'escape' && pages.value.length) {
    event.preventDefault()
    back()
  }
}
// Each time it opens it starts again.
watch(open, (isOpen) => {
  if (isOpen) {
    pages.value = []
    search.value = ''
  }
})

const linkTo = useLinkResolver()
function tagOf(item: CommandItem): string | object {
  return (isLink(item) && linkTo(item.to, item.href)?.is) || 'div'
}
function linkOf(item: CommandItem): Record<string, unknown> {
  return (isLink(item) && linkTo(item.to, item.href)?.attrs) || {}
}

// ── Shortcut ──────────────────────────────────────────────────────────────────────────────

function matches(event: KeyboardEvent, keys: string): boolean {
  const parts = keys.toLowerCase().split('+')
  const key = parts.at(-1)
  const mod = parts.includes('mod')
  return event.key.toLowerCase() === key
    && (mod
      ? event.metaKey || event.ctrlKey
      : event.metaKey === parts.includes('meta') && event.ctrlKey === parts.includes('ctrl'))
    && event.shiftKey === parts.includes('shift')
    && event.altKey === parts.includes('alt')
}
useEventListener('keydown', (event: KeyboardEvent) => {
  if (props.inline || !props.shortcut || event.repeat || !matches(event, props.shortcut))
    return
  event.preventDefault()
  open.value = !open.value
})

const placeholderText = computed(() => page.value
  ? (page.value.placeholder ?? props.placeholder)
  : props.placeholder)
const moreText = (count: number): string => props.moreLabel.replace('{count}', String(count))
const [DefineBox, Box] = createReusableTemplate()
const [DefineLeading, Leading] = createReusableTemplate<{ item: CommandItem }>()
</script>

<template>
  <DefineLeading v-slot="{ item }">
    <MAvatar v-if="item.avatar" v-bind="partAvatarProps(item.avatar, item.label)" :class="list.avatar({ class: part('itemAvatar') })" :ui="itemAvatarUi" />
    <span v-else-if="item.icon && item.color" :class="ui.circle({ class: [TONE_CLASS[item.color], part('circle')] })">
      <MIcon :name="item.icon" :class="ui.circleSymbol({ class: part('circleSymbol') })" />
    </span>
    <MIcon v-else-if="item.icon" :name="item.icon" :class="list.icon({ class: part('itemIcon') })" />
  </DefineLeading>

  <DefineBox>
    <section
      :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.inline && props.class] })"
      :aria-label="props.inline ? props.label : undefined"
      :data-mz-motion="props.inline ? motionAttr : undefined"
      v-bind="props.inline ? $attrs : {}"
    >
      <!-- The search line. -->
      <div :class="ui.header({ class: part('header') })">
        <input
          ref="input"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          :aria-controls="`${id}-list`"
          :aria-activedescendant="entries.length ? optionId(active) : undefined"
          :aria-label="page ? `${props.label}: ${page.label}` : props.label"
          :placeholder="placeholderText"
          :value="search"
          autocomplete="off"
          spellcheck="false"
          enterkeyhint="go"
          :class="ui.input({ class: part('input') })"
          @input="search = ($event.target as HTMLInputElement).value"
          @keydown="onKeydown"
        >
        <!-- Before the input on the screen, after it for focus, which goes to the search first. -->
        <div :class="ui.start({ class: part('start') })">
          <MButton v-if="page" variant="text" icon="arrow_back" :aria-label="props.backLabel" :class="ui.back({ class: part('back') })" :ui="backUi" @click="back" />
          <template v-else>
            <MButton v-if="!props.inline" variant="text" icon="arrow_back" :aria-label="props.closeLabel" :class="ui.close({ class: part('close') })" :ui="closeUi" @click="open = false" />
            <span :class="ui.lead({ class: [!props.inline && 'max-sm:hidden', part('lead')] })" aria-hidden="true"><MIcon name="search" :class="ui.leadSymbol({ class: part('leadSymbol') })" /></span>
          </template>
          <span v-if="page?.label" :class="ui.crumb({ class: part('crumb') })">
            <span :class="ui.crumbLabel({ class: part('crumbLabel') })">{{ page.label }}</span>
            <MIcon name="chevron_right" :class="ui.crumbIcon({ class: part('crumbIcon') })" />
          </span>
        </div>
        <div :class="ui.trail({ class: part('trail') })">
          <MButton v-if="search" variant="text" size="xs" icon="close" :aria-label="props.clearLabel" :ui="clearUi" @click="search = ''; focusInput()" />
        </div>
        <!-- A line on the field's edge, as Material's search: no text, read by screen readers. -->
        <MProgressBar v-if="props.loading" :aria-label="props.loadingLabel" size="xs" radius="none" :disable-animation="animationDisabled" :class="ui.progress({ class: part('progress') })" :ui="progressUi" />
      </div>

      <!-- Filters above the results. Beside them on a wide screen with `side`. -->
      <div v-if="filtering && filterGroups.length" :class="ui.chips({ class: [part('filters'), props.filters === 'side' && 'sm:hidden', part('chips')] })">
        <MChipGroup v-model="chosenScope" :options="filterOptions" layout="scroll" size="sm" :color="props.color" :aria-label="props.label" :ui="chipGroupUi">
          <template #optionTrailing="{ option }">
            <MBadge v-if="countOf(option.value as CommandValue) !== undefined" size="sm" color="neutral" :label="String(countOf(option.value as CommandValue))" :ui="chipBadgeUi" />
          </template>
        </MChipGroup>
      </div>

      <div :class="ui.body({ class: part('body') })">
        <div v-if="filtering && props.filters === 'side' && filterGroups.length" :class="ui.side({ class: [part('filters'), part('side')] })" role="group" :aria-label="props.label">
          <button
            v-for="option in filterOptions"
            :key="String(option.value)"
            type="button"
            :class="ui.sideItem({ class: part('sideItem') })"
            :aria-pressed="chosenScope === option.value"
            :data-active="chosenScope === option.value ? '' : undefined"
            @click="chosenScope = option.value"
          >
            <MIcon :name="option.icon ?? 'apps'" :class="ui.sideIcon({ class: part('sideIcon') })" />
            <span :class="ui.sideLabel({ class: part('sideLabel') })">{{ option.label }}</span>
            <span v-if="countOf(option.value) !== undefined" :class="ui.sideCount({ class: part('sideCount') })">{{ countOf(option.value) }}</span>
          </button>
        </div>

        <div
          ref="results"
          :class="ui.results({ class: part('results') })"
          @mousedown="($event.target as HTMLElement).closest('[role=option]') && $event.preventDefault()"
        >
          <slot v-if="!page" name="before" :search="search" />
          <div
            :id="`${id}-list`"
            :key="pages.length"
            role="listbox"
            :aria-label="page?.label ?? props.label"
            :aria-busy="props.loading ? 'true' : undefined"
            :class="ui.sections({ class: [!animationDisabled && pages.length + Number(wentBack) > 0 && ['animate-slide-in', wentBack ? '[--mz-slide-x:-1.5rem] rtl:[--mz-slide-x:1.5rem]' : '[--mz-slide-x:1.5rem] rtl:[--mz-slide-x:-1.5rem]'], part('sections')] })"
          >
            <div
              v-for="section in sections"
              :key="section.key"
              role="group"
              :aria-labelledby="section.label ? `${id}-g${section.key}` : undefined"
              :data-tiles="section.layout === 'tiles' ? '' : undefined"
              :class="ui.group({ class: part('group') })"
            >
              <div v-if="section.label" :id="`${id}-g${section.key}`" role="presentation" :class="ui.groupLabel({ class: part('groupLabel') })">
                {{ section.label }}
              </div>

              <!-- Side by side, as quick actions. -->
              <div v-if="section.layout === 'tiles'" role="presentation" :class="ui.tiles({ class: part('tiles') })">
                <template v-for="{ entry, index } in section.rows" :key="entry.key">
                  <component
                    :is="tagOf(entry.item)"
                    v-if="entry.type === 'item'"
                    v-bind="linkOf(entry.item)"
                    :id="optionId(index)"
                    role="option"
                    :aria-selected="active === index"
                    :aria-disabled="entry.item.disabled ? 'true' : undefined"
                    :data-highlighted="active === index ? '' : undefined"
                    :data-disabled="entry.item.disabled ? '' : undefined"
                    :class="ui.tile({ class: [TONE_CLASS[entry.item.color && entry.item.color !== 'neutral' ? entry.item.color : props.color], part('tile')] })"
                    @pointermove="hover(index)"
                    @click="choose(entry)"
                  >
                    <MRipple v-if="!entry.item.disabled" :disable-animation="animationDisabled" :ui="tileRippleUi" />
                    <MAvatar v-if="entry.item.avatar" v-bind="partAvatarProps(entry.item.avatar, entry.item.label)" size="lg" :ui="tileAvatarUi" />
                    <span v-else :class="ui.tileIcon({ class: part('tileIcon') })"><MIcon :name="entry.item.icon ?? 'bolt'" :class="ui.tileIconSymbol({ class: part('tileIconSymbol') })" /></span>
                    <span :class="ui.tileLabel({ class: part('tileLabel') })">{{ entry.item.label }}</span>
                    <span v-if="entry.item.description" :class="ui.tileDescription({ class: part('tileDescription') })">{{ entry.item.description }}</span>
                  </component>
                </template>
              </div>

              <!-- One under the other, as the rows of a menu. -->
              <template v-else>
                <div
                  v-for="{ entry, index } in section.rows"
                  :key="entry.key"
                  role="presentation"
                  :data-disabled="entry.type === 'item' && entry.item.disabled ? '' : undefined"
                  :class="list.row({ class: part('item') })"
                >
                  <component
                    :is="entry.type === 'item' ? tagOf(entry.item) : 'div'"
                    v-bind="entry.type === 'item' ? linkOf(entry.item) : {}"
                    :id="optionId(index)"
                    role="option"
                    :aria-selected="active === index"
                    :aria-disabled="isDisabled(entry) ? 'true' : undefined"
                    :data-highlighted="active === index ? '' : undefined"
                    :data-disabled="isDisabled(entry) ? '' : undefined"
                    :class="list.action({ class: part('itemAction') })"
                    @pointermove="hover(index)"
                    @click="choose(entry)"
                  >
                    <MRipple v-if="!isDisabled(entry)" :disable-animation="animationDisabled" :ui="itemRippleUi" />
                    <template v-if="entry.type === 'more'">
                      <span :class="list.leading({ class: part('itemLeading') })"><MIcon name="unfold_more" :class="list.icon({ class: [ui.more(), part('itemIcon'), part('more')] })" /></span>
                      <span :class="list.text({ class: part('itemText') })"><span :class="list.title({ class: [ui.more(), part('itemTitle'), part('more')] })">{{ moreText(entry.count) }}</span></span>
                    </template>
                    <slot v-else name="item" :item="entry.item" :active="active === index" :search="search">
                      <span v-if="entry.item.avatar || entry.item.icon" :class="list.leading({ class: part('itemLeading') })">
                        <Leading :item="entry.item" />
                      </span>
                      <span :class="list.text({ class: part('itemText') })">
                        <span :class="list.title({ class: part('itemTitle') })">
                          <span v-if="entry.path.length" :class="ui.path({ class: part('path') })">{{ entry.path.join(' › ') }} › </span>
                          <MHighlight :text="entry.item.label" :query="query" :ui="highlightUi" />
                        </span>
                        <span v-if="entry.item.description" :class="list.description({ class: part('itemDescription') })"><MHighlight :text="entry.item.description" :query="query" :ui="highlightUi" /></span>
                      </span>
                      <span v-if="entry.item.badge !== undefined || entry.item.shortcut || hasPage(entry.item)" :class="list.trailing({ class: part('itemTrailing') })">
                        <MBadge v-if="entry.item.badge !== undefined" size="sm" color="neutral" :label="String(entry.item.badge)" :ui="itemBadgeUi" />
                        <MKbd v-if="entry.item.shortcut" :keys="entry.item.shortcut" size="sm" :ui="itemKbdUi" />
                        <MIcon v-if="hasPage(entry.item)" name="chevron_right" :class="ui.arrow({ class: part('arrow') })" />
                      </span>
                    </slot>
                  </component>
                </div>
              </template>
            </div>
          </div>

          <!-- Still looking, it holds the place of the results, so nothing jumps and nothing says there are none. -->
          <div v-if="!entries.length && props.loading" role="status" :class="ui.empty({ class: part('empty') })">
            <MEmptyState size="sm" icon="manage_search" :title="props.loadingLabel" loading :disable-animation="animationDisabled" :class="ui.emptyState({ class: part('emptyState') })" :ui="emptyStateUi" />
          </div>
          <div v-else-if="!entries.length" role="status" :class="ui.empty({ class: part('empty') })">
            <slot name="empty" :search="search">
              <MEmptyState
                size="sm"
                icon="search_off"
                :title="props.emptyText"
                :description="typed ? props.emptyDescription : undefined"
                :disable-animation="animationDisabled"
                :class="ui.emptyState({ class: part('emptyState') })"
                :ui="emptyStateUi"
              />
            </slot>
          </div>
        </div>
      </div>

      <!-- Keys mean nothing on a touch screen, so without a footer of its own the line goes too. -->
      <div v-if="props.hints || $slots.footer" :class="ui.footer({ class: [!$slots.footer && 'pointer-coarse:hidden', part('footer')] })">
        <template v-if="props.hints">
          <span :class="ui.hint({ class: part('hint') })"><MKbd keys="up" size="sm" :ui="hintKbdUi" /><MKbd keys="down" size="sm" :ui="hintKbdUi" />{{ props.navigateLabel }}</span>
          <span :class="ui.hint({ class: part('hint') })"><MKbd keys="enter" size="sm" :ui="hintKbdUi" />{{ props.selectLabel }}</span>
          <span v-if="!props.inline || page" :class="ui.hint({ class: part('hint') })"><MKbd keys="escape" size="sm" :ui="hintKbdUi" />{{ page ? props.backLabel : props.closeLabel }}</span>
        </template>
        <span v-if="$slots.footer" :class="ui.footerEnd({ class: part('footerEnd') })"><slot name="footer" /></span>
      </div>
    </section>
  </DefineBox>

  <Box v-if="props.inline" />
  <MDialog
    v-else
    v-model:open="open"
    :title="props.label"
    :size="props.size"
    position="top"
    fullscreen="mobile"
    :closable="false"
    :disable-animation="animationDisabled"
    :class="props.class"
    :ui="dialogUi"
    v-bind="$attrs"
    @close="onDialogClose"
  >
    <template v-if="$slots.trigger" #trigger>
      <slot name="trigger" />
    </template>
    <Box />
  </MDialog>
</template>
