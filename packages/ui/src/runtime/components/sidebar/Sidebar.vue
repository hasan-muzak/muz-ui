<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { ListEntry, ListSlots, ListValue } from '../list/list'
import type { AccountSlots, NavigationRailItem, NavigationRailSlots } from '../navigation-rail/navigation-rail'
import type { SidebarProps, SidebarSection } from './sidebar'
import { computed, inject, provide, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Account from '../../internal/Account.vue'
import { toLength } from '../../utils/length'
import { baseTheme } from '../../utils/themes'
import { forwardUi } from '../../utils/ui'
import { APP_LAYOUT } from '../app-layout/context'
import MButton from '../button/Button.vue'
import MList from '../list/List.vue'
import MNavigationRail from '../navigation-rail/NavigationRail.vue'
import { sidebarMaterial } from './sidebar.material'
import { sidebarNormal } from './sidebar.normal'

const _props = withDefaults(defineProps<SidebarProps>(), {
  variant: 'plain',
  collapsible: true,
  width: '16rem',
  size: 'md',
  color: 'secondary',
  label: 'Main',
  collapseLabel: 'Collapse sidebar',
  expandLabel: 'Expand sidebar',
  disableAnimation: undefined,
})
defineSlots<{
  /** Above the rows, such as the app or the account to switch. Receives `collapsed`. */
  header?: (props: { collapsed: boolean }) => unknown
  /** Below the rows, such as a setup list or the use of a plan. Receives `collapsed`. */
  footer?: (props: { collapsed: boolean }) => unknown
  /** At the top of the rail, below the button that folds it, such as a logo. */
  railHeader?: () => unknown
  /** At the bottom of the rail, such as help or who is signed in. */
  railFooter?: () => unknown
}>()
/** Value of the selected row. A `to` link is marked by the router without it. */
const model = defineModel<ListValue>()
/** Value of the section that is shown: its `value`, or its label. The one with the selected row, or the first, when not set. */
const section = defineModel<ListValue>('section')
/** Folded to its icons. Works without `v-model` too; in an `MAppLayout` it is the layout's, kept with `persist`. */
const collapsedModel = defineModel<boolean | undefined>('collapsed', { default: undefined })

const props = useDefaults(_props, 'MSidebar')
const { theme } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: sidebarMaterial, normal: sidebarNormal })
const part = (name: keyof NonNullable<SidebarProps['ui']>) => props.ui?.[name]

// ── Folding ──────────────────────────────────────────────────────────────────────────────

const layout = inject(APP_LAYOUT, null)
/** In a layout's drawer it is never folded, and a row closes the drawer. */
const inDrawer = !!layout?.inDrawer
const collapsed = computed({
  get: () => collapsedModel.value ?? layout?.collapsed.value ?? false,
  set: (value) => {
    collapsedModel.value = value
    if (layout && !inDrawer)
      layout.collapsed.value = value
  },
})
// In a layout whose header is across, its menu button folds it.
const canFold = computed(() => props.collapsible && !inDrawer)
const hasToggle = computed(() => canFold.value && !layout?.barToggles.value)
function onSelect(): void {
  if (inDrawer)
    layout!.drawer.value = false
}
// Its rail chooses sections, which only show their rows.
provide(APP_LAYOUT, null)

const hasSections = computed(() => !!props.sections?.length)
// The rail's, the rows', the button's and the account's parts, under their prefixes. Their roots are this one's parts.
const railUi = computed(() => ({
  ...forwardUi<NavigationRailSlots>(props.ui, 'rail'),
  root: undefined,
}))
const listUi = computed(() => ({
  ...forwardUi<ListSlots>(props.ui, 'list'),
  root: undefined,
}))
const toggleUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'toggle'),
  root: undefined,
}))
const accountUi = computed(() => ({
  ...forwardUi<AccountSlots>(props.ui, 'account'),
  root: undefined,
}))
const isFolded = computed(() => canFold.value && collapsed.value)
const ui = computed(() => recipe.value({
  variant: props.variant,
  collapsed: isFolded.value,
  hidden: hasSections.value && isFolded.value,
}))

// ── Sections ─────────────────────────────────────────────────────────────────────────────

const keyOf = (one: SidebarSection): ListValue => one.value ?? one.label
/** Whether a value is among these rows, at any depth. */
function holds(entries: ListEntry[], value: ListValue): boolean {
  return entries.some(entry => entry.type !== 'divider' && (('value' in entry && entry.value === value) || holds(entry.items ?? [], value)))
}
const current = computed(() => {
  const all = props.sections ?? []
  return all.find(one => keyOf(one) === section.value)
    ?? (model.value === undefined
      ? undefined
      : all.find(one => holds(one.items, model.value!)))
    ?? all.find(one => !one.disabled)
})
// A row chosen in another section, such as from the menu of a folded rail, shows that section.
watch(model, (value) => {
  const owner = value === undefined
    ? undefined
    : props.sections?.find(one => holds(one.items, value))
  if (owner && keyOf(owner) !== section.value)
    section.value = keyOf(owner)
})
const currentKey = computed(() => current.value && keyOf(current.value))
const rows = computed(() => hasSections.value
  ? current.value?.items ?? []
  : props.items ?? [])

const railItems = computed<NavigationRailItem[]>(() => (props.sections ?? []).map(one => ({
  label: one.label,
  icon: one.icon,
  value: keyOf(one),
  badge: one.badge,
  disabled: one.disabled,
  end: one.end,
  active: one === current.value,
  // Folded, its rows are a menu beside it, under its name: the drawer that had them is gone.
  items: isFolded.value
    ? [
        { type: 'group' as const, label: one.label, items: one.items },
      ]
    : undefined,
})))
// ── Look ─────────────────────────────────────────────────────────────────────────────────

/** Folded without a rail, the list is one: as wide as its icons. */
const FOLDED_WIDTH = {
  xs: '2.625rem',
  sm: '3rem',
  md: '3.375rem',
  lg: '3.75rem',
  xl: '4.5rem',
}
const panelWidth = computed(() => {
  if (!isFolded.value)
    return toLength(props.width)
  return hasSections.value ? '0px' : FOLDED_WIDTH[props.size]
})
const itemRadius = computed(() => props.itemRadius ?? (baseTheme(theme.value) === 'material'
  ? 'full'
  : undefined))
const toggleIcon = computed(() => isFolded.value ? 'menu' : 'menu_open')
const toggleLabel = computed(() => isFolded.value ? props.expandLabel : props.collapseLabel)
function toggle() {
  collapsed.value = !collapsed.value
}
</script>

<template>
  <aside
    :class="ui.root({ class: [part('root'), props.class] })"
    :aria-label="props.label"
    :data-collapsed="isFolded ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <MNavigationRail
      v-if="hasSections"
      v-model:selected="model"
      :model-value="currentKey"
      :items="railItems"
      :color="props.color"
      :account="props.account"
      :ui="railUi"
      :disable-animation="animationDisabled"
      :class="ui.rail({ class: part('rail') })"
      @update:model-value="section = $event"
    >
      <template v-if="hasToggle || $slots.railHeader" #header>
        <MButton
          v-if="hasToggle"
          variant="text"
          :icon="toggleIcon"
          :aria-label="toggleLabel"
          :aria-expanded="!isFolded"
          :class="ui.toggle({ class: part('toggle') })"
          :ui="toggleUi"
          @click="toggle"
        />
        <slot name="railHeader" />
      </template>
      <template v-if="$slots.railFooter" #footer>
        <slot name="railFooter" />
      </template>
    </MNavigationRail>

    <div
      :class="ui.panel({ class: part('panel') })"
      :style="{ width: panelWidth }"
      :inert="hasSections && isFolded"
    >
      <div v-if="$slots.header || (hasToggle && !hasSections)" :class="ui.header({ class: part('header') })">
        <div v-if="$slots.header" :class="ui.headerContent({ class: part('headerContent') })">
          <slot name="header" :collapsed="isFolded" />
        </div>
        <MButton
          v-if="hasToggle && !hasSections"
          variant="text"
          :icon="toggleIcon"
          :aria-label="toggleLabel"
          :aria-expanded="!isFolded"
          :class="ui.toggle({ class: ['shrink-0', !$slots.header && !isFolded && 'ms-auto', part('toggle')] })"
          :ui="toggleUi"
          @click="toggle"
        />
      </div>

      <div v-if="hasSections && current" :class="ui.title({ class: part('title') })">
        {{ current.label }}
      </div>

      <div :class="ui.body({ class: part('body') })">
        <MList
          v-model="model"
          :items="rows"
          :rail="isFolded && !hasSections"
          :size="props.size"
          :color="props.color"
          :item-radius="itemRadius"
          navigation
          :disable-animation="animationDisabled"
          :class="ui.list({ class: part('list') })"
          :ui="listUi"
          @select="onSelect"
        />
      </div>

      <div v-if="$slots.footer" :class="ui.footer({ class: part('footer') })">
        <slot name="footer" :collapsed="isFolded" />
      </div>
      <div v-if="props.account && !hasSections" :class="ui.account({ class: part('account') })">
        <Account :account="props.account" :row="!isFolded" :color="props.color" :still="animationDisabled" :ui="accountUi" />
      </div>
    </div>
  </aside>
</template>
