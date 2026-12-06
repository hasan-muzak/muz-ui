<script setup lang="ts">
import type { FunctionalComponent, VNode } from 'vue'
import type { BadgeSlots } from '../badge/badge'
import type { IconSlots } from '../icon/icon'
import type { ListValue } from '../list/list'
import type { MenuSlots } from '../menu/menu'
import type { AccountSlots, NavigationRailItem, NavigationRailProps } from './navigation-rail'
import { createReusableTemplate } from '@vueuse/core'
import { computed, h, inject, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Account from '../../internal/Account.vue'
import { useLinkResolver } from '../../internal/useLink'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import { APP_LAYOUT } from '../app-layout/context'
import MBadge from '../badge/Badge.vue'
import MIcon from '../icon/Icon.vue'
import MMenu from '../menu/Menu.vue'
import { navigationRailMaterial } from './navigation-rail.material'
import { navigationRailNormal } from './navigation-rail.normal'

const _props = withDefaults(defineProps<NavigationRailProps>(), {
  color: 'secondary',
  align: 'start',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A destination was chosen. */
  select: [item: NavigationRailItem]
}>()
const slots = defineSlots<{
  /** Above the destinations, such as a menu button, a logo or a FAB. */
  header?: () => unknown
  /** At the bottom, such as settings or who is signed in. */
  footer?: () => unknown
  /** Replaces the icon of a destination. Receives `item` and `active`. */
  icon?: (props: { item: NavigationRailItem, active: boolean }) => unknown
}>()
/** Value of the current destination. */
const model = defineModel<ListValue>()
/** Value of the row chosen in the menu of a destination with `items`. */
const selected = defineModel<ListValue>('selected')

const props = useDefaults(_props, 'MNavigationRail')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: navigationRailMaterial, normal: navigationRailNormal })
const ui = computed(() => recipe.value({ align: props.align }))
const part = (name: keyof NonNullable<NavigationRailProps['ui']>) => props.ui?.[name]
// Their roots are this one's `icon` and `badge` parts, given as their class.
const iconUi = computed(() => ({
  ...forwardUi<IconSlots>(props.ui, 'icon'),
  root: undefined,
}))
const badgeUi = computed(() => ({
  ...forwardUi<BadgeSlots>(props.ui, 'badge'),
  root: undefined,
}))
const menuUi = computed(() => forwardUi<MenuSlots>(props.ui, 'menu'))
// Its root is the box around it here, `account`.
const accountUi = computed(() => ({
  ...forwardUi<AccountSlots>(props.ui, 'account'),
  root: undefined,
}))

/** The places at the top, and those at the bottom, such as settings. */
const top = computed(() => (props.items ?? []).filter(item => !item.end))
const bottom = computed(() => (props.items ?? []).filter(item => item.end))
const [DefinePlaces, Places] = createReusableTemplate<{ places: NavigationRailItem[], end?: boolean }>()

const isActive = (item: NavigationRailItem): boolean => !!item.active || (item.value !== undefined && model.value === item.value)

const linkTo = useLinkResolver()
/** The element of a destination: a router link, a link, or a button. Without a router a `to` is an address. */
function tagOf(item: NavigationRailItem): string | object {
  if (item.disabled) {
    return item.to !== undefined || item.href !== undefined
      ? 'a'
      : 'button'
  }
  return linkTo(item.to, item.href)?.is ?? 'button'
}
function attrsOf(item: NavigationRailItem): Record<string, unknown> {
  const active = isActive(item)
  const { label: _label, icon: _icon, value: _value, active: _active, badge: _badge, items: _items, disabled, href, to, ...rest } = item
  return {
    ...rest,
    ...(disabled
      ? {
          'aria-disabled': 'true',
          'data-disabled': '',
          ...(href === undefined && to === undefined
            ? { disabled: true, type: 'button' }
            : {}),
        }
      : linkTo(to, href)?.attrs ?? { type: 'button' }),
    // A router link sets its own; a button in a rail is a page all the same.
    ...(active
      ? { 'aria-current': 'page', 'data-active': '' }
      : {}),
  }
}
/** In a layout's drawer a choice closes the drawer. A sidebar's sections only show their rows. */
const layout = inject(APP_LAYOUT, null)
function closeDrawer(): void {
  if (layout?.inDrawer)
    layout.drawer.value = false
}
function choose(item: NavigationRailItem): void {
  if (item.disabled || item.items?.length)
    return
  if (item.value !== undefined)
    model.value = item.value
  emit('select', item)
  closeDrawer()
}
watch(selected, closeDrawer)
function badgeLabel(badge: NavigationRailItem['badge']): string | undefined {
  return typeof badge === 'boolean'
    ? undefined
    : String(badge)
}

/**
 * One destination, alone or as the trigger of its menu. A function and not a template, so
 * what the menu puts on its trigger falls through to the element.
 */
const Destination: FunctionalComponent<{ item: NavigationRailItem }> = ({ item }) => {
  const active = isActive(item)
  const tag = tagOf(item)
  const children = () => [
    h('span', {
      'data-mz-indicator': '',
      'class': ui.value.indicator({
        class: part('indicator'),
      }),
    }, [
      (slots.icon?.({ item, active }) as VNode[] | undefined) ?? h(MIcon, {
        name: item.icon,
        fill: active,
        class: ui.value.icon({
          class: part('icon'),
        }),
        ui: iconUi.value,
      }),
      item.badge !== undefined && item.badge !== false && h(MBadge, {
        dot: item.badge === true,
        label: badgeLabel(item.badge),
        color: 'error',
        size: 'sm',
        class: ui.value.badge({
          class: part('badge'),
        }),
        ui: badgeUi.value,
      }),
    ]),
    h('span', {
      class: ui.value.label({
        class: part('label'),
      }),
    }, item.label),
  ]
  const own = {
    ...attrsOf(item),
    class: ui.value.item({
      class: part('item'),
    }),
    onClick: () => choose(item),
  }
  // A router link takes its content as a slot, an element as children.
  return typeof tag === 'string'
    ? h(tag as string, own, children())
    : h(tag, own, { default: children })
}
Destination.props = ['item']
</script>

<template>
  <nav
    :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.class] })"
    :aria-label="props.label"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.header" :class="ui.header({ class: part('header') })">
      <slot name="header" />
    </div>
    <DefinePlaces v-slot="{ places, end }">
      <ul :class="end ? ui.end({ class: part('end') }) : ui.items({ class: part('items') })">
        <li v-for="(item, index) in places" :key="item.value === undefined ? index : String(item.value)" :class="ui.place({ class: part('place') })">
          <!-- Its rows are a menu beside it, as in a list that is a rail. -->
          <MMenu
            v-if="item.items?.length && !item.disabled"
            :items="item.items"
            side="right"
            :align="end ? 'end' : 'start'"
            :offset="4"
            :color="props.color"
            :disable-animation="animationDisabled"
            :ui="menuUi"
            :model-value="selected"
            @update:model-value="selected = $event"
          >
            <template #trigger>
              <Destination :item="item" />
            </template>
          </MMenu>
          <Destination v-else :item="item" />
        </li>
      </ul>
    </DefinePlaces>
    <Places :places="top" />
    <div v-if="bottom.length || $slots.footer || props.account" :class="ui.footer({ class: part('footer') })">
      <Places v-if="bottom.length" :places="bottom" end />
      <slot name="footer" />
      <div v-if="props.account" :class="ui.account({ class: part('account') })">
        <Account :account="props.account" :color="props.color" :still="animationDisabled" :ui="accountUi" />
      </div>
    </div>
  </nav>
</template>
