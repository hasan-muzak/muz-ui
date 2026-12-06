<script setup lang="ts">
import type { PopoverSlots } from '../popover/popover'
import type { AvatarData, AvatarGroupProps, AvatarSlots } from './avatar'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { lookDefaults } from '../../internal/useChoiceGroup'
import { forwardUi } from '../../utils/ui'
import MPopover from '../popover/Popover.vue'
import MProvider from '../provider/Provider.vue'
import { avatarProps } from './avatar'
import { avatarGroupMaterial } from './avatar.material'
import { avatarGroupNormal } from './avatar.normal'
import MAvatar from './Avatar.vue'

defineOptions({ inheritAttrs: false })

// The look has no defaults here, so what is not set comes from `MAvatar`.
const _props = withDefaults(defineProps<AvatarGroupProps>(), {
  moreLabel: 'more',
  overlap: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** `MAvatar`s, instead of `avatars`. */
  default?: () => unknown
  /** Replaces each avatar, to put a tooltip around it for example. `avatar` is the entry. */
  avatar?: (props: { avatar: AvatarData, index: number }) => unknown
  /** Replaces the avatar with the number and its popover. Receives how many are hidden, and those that are known. */
  more?: (props: { count: number, hidden: AvatarData[] }) => unknown
}>()

const props = useDefaults(_props, 'MAvatarGroup')
const context = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: avatarGroupMaterial, normal: avatarGroupNormal })
const defaults = computed(() => lookDefaults('MAvatar', props, [
  'variant',
  'color',
  'size',
  'fontSize',
  'radius',
]))

/** The shape the avatars will have, which may be a default of the app. */
const radius = computed(() => props.radius ?? context.defaults.value.MAvatar?.radius)
const ui = computed(() => recipe.value({
  overlap: props.overlap,
  round: !radius.value || (radius.value === 'full' && context.shape.value !== 'sharp'),
}))
const avatarUi = computed(() => forwardUi<AvatarSlots>(props.ui, 'avatar'))
const popoverUi = computed(() => forwardUi<PopoverSlots>(props.ui, 'popover'))
// Its own root is `more`, through `class`; the box makes room for a number.
const moreUi = computed(() => {
  const own = forwardUi<AvatarSlots>(props.ui, 'more')
  return {
    ...own,
    root: undefined,
    box: ['px-[0.35em]', own?.box].filter(Boolean).join(' '),
  }
})

const entries = computed(() => {
  const seen = new Map<string, number>()
  return (props.avatars ?? []).map((avatar, index) => {
    const id = String(avatar.value ?? `${avatar.name ?? ''}:${avatar.src ?? ''}`)
    const times = seen.get(id) ?? 0
    seen.set(id, times + 1)
    return { avatar, index, key: `${id}:${times}` }
  })
})
const shown = computed(() => props.max === undefined
  ? entries.value
  : entries.value.slice(0, Math.max(0, props.max)))
const hidden = computed(() => entries.value.slice(shown.value.length))
const count = computed(() => Math.max(props.total ?? 0, entries.value.length) - shown.value.length)

const exact = computed(() => new Intl.NumberFormat(context.locale.value))
const short = computed(() => new Intl.NumberFormat(context.locale.value, { notation: 'compact', maximumFractionDigits: 1 }))
</script>

<template>
  <MProvider local :defaults="defaults" :disable-animation="props.disableAnimation">
    <div
      role="group"
      v-bind="$attrs"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
    >
      <slot>
        <template v-for="entry in shown" :key="entry.key">
          <slot name="avatar" :avatar="entry.avatar" :index="entry.index">
            <MAvatar v-bind="avatarProps(entry.avatar)" :ui="avatarUi" />
          </slot>
        </template>
      </slot>
      <slot v-if="count > 0 && !$slots.default" name="more" :count="count" :hidden="hidden.map(entry => entry.avatar)">
        <MPopover v-if="hidden.length" :ui="{ ...popoverUi, root: ui.popover({ class: props.ui?.popover }) }">
          <template #trigger>
            <MAvatar as="button" color="neutral" :class="ui.more({ class: props.ui?.more })" :ui="moreUi">
              <span aria-hidden="true" dir="ltr" :class="ui.count({ class: props.ui?.count })">+{{ short.format(count) }}</span><span class="sr-only">{{ exact.format(count) }} {{ props.moreLabel }}</span>
            </MAvatar>
          </template>
          <MProvider local :defaults="defaults">
            <ul role="list" :class="ui.list({ class: props.ui?.list })">
              <li v-for="entry in hidden" :key="entry.key" :class="ui.listItem({ class: props.ui?.listItem })">
                <MAvatar v-bind="avatarProps(entry.avatar)" size="sm" :ui="avatarUi" :alt="entry.avatar.to || entry.avatar.href ? undefined : ''" />
                <span :class="ui.name({ class: props.ui?.name })" :aria-hidden="entry.avatar.to || entry.avatar.href ? 'true' : undefined">{{ entry.avatar.name }}</span>
              </li>
              <li v-if="count > hidden.length" :class="ui.rest({ class: props.ui?.rest })">
                +{{ exact.format(count - hidden.length) }} {{ props.moreLabel }}
              </li>
            </ul>
          </MProvider>
        </MPopover>
        <MAvatar v-else color="neutral" :class="ui.more({ class: props.ui?.more })" :ui="moreUi">
          <span aria-hidden="true" dir="ltr" :class="ui.count({ class: props.ui?.count })">+{{ short.format(count) }}</span><span class="sr-only">{{ exact.format(count) }} {{ props.moreLabel }}</span>
        </MAvatar>
      </slot>
    </div>
  </MProvider>
</template>
