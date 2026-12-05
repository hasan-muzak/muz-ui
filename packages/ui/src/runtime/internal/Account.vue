<script setup lang="ts">
import type { AccentFamily } from '../color/roles'
import type { NavigationAccount } from '../components/navigation-rail/navigation-rail'
import { computed } from 'vue'
import MAvatar from '../components/avatar/Avatar.vue'
import MIcon from '../components/icon/Icon.vue'
import MMenu from '../components/menu/Menu.vue'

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
}>()

const { name, description: _description, items: _items, label: _label, ...avatar } = props.account
const label = computed(() => props.account.label ?? `Account: ${props.account.name}`)
const hasMenu = computed(() => !!props.account.items?.length)
const box = computed(() => props.row
  ? 'flex w-full min-w-0 items-center gap-3 rounded-sm p-1.5 text-start'
  // Room around the avatar, so pointing at it lights up a ring around it and not the picture.
  : 'flex rounded-pill p-1.5')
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
  >
    <template #trigger>
      <button
        type="button"
        :aria-label="label"
        class="cursor-pointer focus-ring transition-colors motion-150 hover:bg-on-surface/8 data-[state=open]:bg-on-surface/8" :class="[box]"
      >
        <MAvatar :name="name" v-bind="avatar" :size="props.row ? 'sm' : 'md'" class="shrink-0" />
        <template v-if="props.row">
          <span class="flex min-w-0 grow flex-col">
            <span class="truncate text-sm/5 font-medium text-on-surface">{{ name }}</span>
            <span v-if="props.account.description" class="truncate text-xs/4 text-on-surface-variant">{{ props.account.description }}</span>
          </span>
          <MIcon name="unfold_more" class="shrink-0 text-on-surface-variant" />
        </template>
      </button>
    </template>
    <template #header>
      <div class="flex min-w-0 flex-col">
        <span class="truncate text-sm/5 font-medium text-on-surface">{{ name }}</span>
        <span v-if="props.account.description" class="truncate text-xs/4 text-on-surface-variant">{{ props.account.description }}</span>
      </div>
    </template>
  </MMenu>
  <div v-else :class="box">
    <MAvatar :name="name" v-bind="avatar" :size="props.row ? 'sm' : 'md'" class="shrink-0" />
    <span v-if="props.row" class="flex min-w-0 grow flex-col">
      <span class="truncate text-sm/5 font-medium text-on-surface">{{ name }}</span>
      <span v-if="props.account.description" class="truncate text-xs/4 text-on-surface-variant">{{ props.account.description }}</span>
    </span>
  </div>
</template>
