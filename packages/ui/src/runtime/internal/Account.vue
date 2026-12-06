<script setup lang="ts">
import type { AccentFamily } from '../color/roles'
import type { AvatarSlots } from '../components/avatar/avatar'
import type { MenuSlots } from '../components/menu/menu'
import type { AccountSlots, NavigationAccount } from '../components/navigation-rail/navigation-rail'
import { computed } from 'vue'
import MAvatar from '../components/avatar/Avatar.vue'
import MIcon from '../components/icon/Icon.vue'
import MMenu from '../components/menu/Menu.vue'
import { tv } from '../utils/tv'
import { forwardUi } from '../utils/ui'

/**
 * Who is signed in, at the bottom of a rail or a sidebar: an avatar, or a row with the name,
 * that opens a menu headed by who it is.
 */
const props = defineProps<{
  account: NavigationAccount
  /** An avatar alone, or a row with the name and the description. */
  row?: boolean
  color?: AccentFamily
  still?: boolean
  /** Extra classes per part; the rail and the sidebar pass theirs under `account`. */
  ui?: AccountSlots
}>()

const recipe = tv({
  slots: {
    root: '',
    avatar: 'shrink-0',
    text: 'flex min-w-0 grow flex-col',
    name: 'truncate text-sm/5 font-medium text-on-surface',
    description: 'truncate text-sm/5 text-on-surface-variant',
    icon: 'shrink-0 text-on-surface-variant',
    heading: 'flex min-w-0 flex-col',
  },
  variants: {
    row: {
      true: { root: 'flex w-full min-w-0 items-center gap-3 rounded-sm p-1.5 text-start' },
      // Room around the avatar, so pointing at it lights up a ring around it and not the picture.
      false: { root: 'flex rounded-pill p-1.5' },
    },
    menu: {
      true: { root: 'cursor-pointer focus-ring transition-colors motion-150 hover:bg-row-hover data-[state=open]:bg-on-surface/8' },
    },
  },
})

const { name, description: _description, items: _items, label: _label, ...avatar } = props.account
const label = computed(() => props.account.label ?? `Account: ${props.account.name}`)
const hasMenu = computed(() => !!props.account.items?.length)
const ui = computed(() => recipe({ row: !!props.row, menu: hasMenu.value }))
const avatarUi = computed(() => forwardUi<AvatarSlots>(props.ui, 'avatar'))
const menuUi = computed(() => forwardUi<MenuSlots>(props.ui, 'menu'))
</script>

<template>
  <MMenu
    v-if="hasMenu"
    :items="props.account.items"
    side="right"
    align="end"
    :offset="8"
    :color="props.color"
    :disable-animation="props.still"
    :ui="menuUi"
  >
    <template #trigger>
      <button type="button" :aria-label="label" :class="ui.root({ class: props.ui?.root })">
        <MAvatar :name="name" v-bind="avatar" :size="props.row ? 'sm' : 'md'" :class="ui.avatar({ class: props.ui?.avatar })" :ui="avatarUi" />
        <template v-if="props.row">
          <span :class="ui.text({ class: props.ui?.text })">
            <span :class="ui.name({ class: props.ui?.name })">{{ name }}</span>
            <span v-if="props.account.description" :class="ui.description({ class: props.ui?.description })">{{ props.account.description }}</span>
          </span>
          <MIcon name="unfold_more" :class="ui.icon({ class: props.ui?.icon })" />
        </template>
      </button>
    </template>
    <template #header>
      <div :class="ui.heading({ class: props.ui?.heading })">
        <span :class="ui.name({ class: props.ui?.name })">{{ name }}</span>
        <span v-if="props.account.description" :class="ui.description({ class: props.ui?.description })">{{ props.account.description }}</span>
      </div>
    </template>
  </MMenu>
  <div v-else :class="ui.root({ class: props.ui?.root })">
    <MAvatar :name="name" v-bind="avatar" :size="props.row ? 'sm' : 'md'" :class="ui.avatar({ class: props.ui?.avatar })" :ui="avatarUi" />
    <span v-if="props.row" :class="ui.text({ class: props.ui?.text })">
      <span :class="ui.name({ class: props.ui?.name })">{{ name }}</span>
      <span v-if="props.account.description" :class="ui.description({ class: props.ui?.description })">{{ props.account.description }}</span>
    </span>
  </div>
</template>
