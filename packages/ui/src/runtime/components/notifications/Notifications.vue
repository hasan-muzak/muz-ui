<script setup lang="ts">
import type { AvatarSlots } from '../avatar/avatar'
import type { BadgeSlots } from '../badge/badge'
import type { ButtonSlots } from '../button/button'
import type { PopoverSlots } from '../popover/popover'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TabSlots, TabsSlots } from '../tabs/tabs'
import type { NotificationAction, NotificationItem, NotificationsProps } from './notifications'
import { createReusableTemplate, useIntervalFn, useMounted, useNow } from '@vueuse/core'
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { relativeTime } from '../../utils/relative-time'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MAvatar from '../avatar/Avatar.vue'
import MBadge from '../badge/Badge.vue'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MPopover from '../popover/Popover.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import MTab from '../tabs/Tab.vue'
import MTabs from '../tabs/Tabs.vue'
import { notificationsMaterial } from './notifications.material'
import { notificationsNormal } from './notifications.normal'

defineOptions({ inheritAttrs: false })
const _props = withDefaults(defineProps<NotificationsProps>(), {
  tabs: true,
  detail: true,
  color: 'primary',
  placeholderRows: 3,
  title: 'Notifications',
  label: 'Notifications',
  allLabel: 'All',
  unreadLabel: 'Unread',
  markAllLabel: 'Mark all as read',
  backLabel: 'Back',
  emptyText: 'No notifications yet',
  caughtUpText: 'You are all caught up',
  endText: 'No more notifications',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Notifications were read: one that was opened, or all of them. */
  read: [ids: (string | number)[]]
  /** A notification was chosen. */
  select: [item: NotificationItem]
  /** A button of an opened notification was pressed. */
  action: [action: NotificationAction, item: NotificationItem]
}>()
defineSlots<{
  /** Replaces the bell. Receives `unread`, the count. */
  trigger?: (props: { unread: number }) => unknown
  /** Buttons in the header, such as a filter or settings. */
  actions?: () => unknown
  /** Replaces what is in a notification in the list. Receives `item`. */
  item?: (props: { item: NotificationItem }) => unknown
  /** Replaces what an opened notification shows below its title. Receives `item`. */
  detail?: (props: { item: NotificationItem }) => unknown
  /** Replaces the text without notifications. */
  empty?: () => unknown
  /** Below the list, such as a link to all of them. Replaces `endText`. */
  footer?: () => unknown
}>()
/** The popover is open. Works without `v-model:open` too. */
const open = defineModel<boolean>('open', { default: false })
/** `all` or `unread`. Works without `v-model:tab` too. */
const tab = defineModel<'all' | 'unread'>('tab', { default: 'all' })
/** The `id` of the notification that is open in the box. Works without `v-model:opened` too. */
const opened = defineModel<string | number | null>('opened', { default: null })

const props = useDefaults(_props, 'MNotifications')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: notificationsMaterial, normal: notificationsNormal })
const wentBack = ref(false)
const ui = computed(() => recipe.value({ inline: !!props.inline, back: wentBack.value && !animationDisabled.value }))
const part = (name: keyof NonNullable<NotificationsProps['ui']>) => props.ui?.[name]
/** The parts of a component inside, under its prefix. `root` goes when a part of this one already styles it. */
function inner<S extends object>(prefix: string, ownRoot = true): S | undefined {
  const found = forwardUi<S>(props.ui, prefix)
  return ownRoot && found
    ? { ...found, root: undefined }
    : found
}
const bellUi = computed(() => inner<ButtonSlots>('bell', false))
const backUi = computed(() => inner<ButtonSlots>('back'))
const markAllUi = computed(() => inner<ButtonSlots>('markAll', false))
const detailActionUi = computed(() => inner<ButtonSlots>('detailAction', false))
const triggerBadgeUi = computed(() => inner<BadgeSlots>('triggerBadge'))
const progressUi = computed(() => inner<ProgressBarSlots>('progress'))
const avatarUi = computed(() => inner<AvatarSlots>('avatar'))
/** A tab has no `root`: its own part is `tab`, so `tab` alone reaches it. */
const tabUi = computed((): TabSlots | undefined => {
  const own = forwardUi<TabSlots & { root?: string }>(props.ui, 'tab')
  if (!own)
    return undefined
  const { root, ...rest } = own
  return { ...rest, tab: [root, rest.tab].filter(Boolean).join(' ') || undefined }
})
const skeletonUi = computed(() => ({
  avatar: inner<SkeletonSlots>('skeletonAvatar'),
  meta: inner<SkeletonSlots>('skeletonMeta'),
  title: inner<SkeletonSlots>('skeletonTitle'),
  text: inner<SkeletonSlots>('skeletonText'),
}))
const tabsUi = computed((): TabsSlots => {
  const own = inner<TabsSlots>('tabs')
  return {
    ...own,
    list: ui.value.tabsList({ class: own?.list }),
    actions: ui.value.tabsActions({ class: own?.actions }),
  }
})
const popoverUi = computed((): PopoverSlots => {
  const own = forwardUi<PopoverSlots>(props.ui, 'popover')
  return {
    ...own,
    root: ui.value.popover({ class: own?.root }),
    body: ui.value.popoverBody({ class: own?.body }),
  }
})

// ── Read and unread ───────────────────────────────────────────────────────────────────────

/** Read here, before the app has said so: the box does not wait for the server. */
const seen = ref(new Set<string | number>())
const isUnread = (item: NotificationItem): boolean => !!item.unread && !seen.value.has(item.id)
const all = computed(() => props.items ?? [])
const unread = computed(() => all.value.filter(isUnread))
const shown = computed(() => props.tabs && tab.value === 'unread'
  ? unread.value
  : all.value)
const current = computed(() => opened.value === null
  ? undefined
  : all.value.find(item => item.id === opened.value))

function markRead(items: NotificationItem[]): void {
  const ids = items.filter(isUnread).map(item => item.id)
  if (!ids.length)
    return
  seen.value = new Set([
    ...seen.value,
    ...ids,
  ])
  emit('read', ids)
}

// ── Opening one ───────────────────────────────────────────────────────────────────────────

const box = useTemplateRef<HTMLElement>('box')
function choose(item: NotificationItem): void {
  emit('select', item)
  markRead([item])
  if (!props.detail)
    return
  wentBack.value = false
  opened.value = item.id
  nextTick(() => box.value?.querySelector<HTMLElement>('[data-mz-back]')?.focus())
}
function goBack(): void {
  const id = opened.value
  wentBack.value = true
  opened.value = null
  // Focus goes back to where it was.
  nextTick(() => box.value?.querySelector<HTMLElement>(`[data-mz-note="${CSS.escape(String(id))}"]`)?.focus())
}

// ── Time ──────────────────────────────────────────────────────────────────────────────────

/** How long ago depends on the clock, which the server and the browser read apart. */
const mounted = useMounted()
// Once a minute is enough for minutes ago, and not every frame.
const clock = useNow({
  scheduler: tick => useIntervalFn(tick, 60_000),
})
function timeText(time: NotificationItem['time']): string {
  if (time === undefined || typeof time === 'string')
    return time ?? ''
  if (props.now === undefined && !mounted.value)
    return ''
  return relativeTime(time, props.now ?? clock.value, locale.value)
}
/** Written with the words, so neither differs between the server and the browser. */
function isoOf(time: NotificationItem['time']): string | undefined {
  return time === undefined || typeof time === 'string' || (props.now === undefined && !mounted.value)
    ? undefined
    : new Date(time).toISOString()
}

function avatarOf(item: NotificationItem) {
  return typeof item.avatar === 'string'
    ? { src: item.avatar, name: item.title }
    : item.avatar
}
const isEmpty = computed(() => !shown.value.length && !(props.loading && !all.value.length))
const badgeText = computed(() => unread.value.length > 99
  ? '99+'
  : String(unread.value.length))
const [DefineBox, Box] = createReusableTemplate()
const [DefineLeading, Leading] = createReusableTemplate<{ item: NotificationItem }>()
</script>

<template>
  <DefineLeading v-slot="{ item }">
    <MAvatar v-if="item.avatar" v-bind="avatarOf(item)" size="md" :class="ui.avatar({ class: part('avatar') })" :ui="avatarUi" />
    <span v-else-if="item.icon" :class="ui.leading({ class: [TONE_CLASS[item.color ?? props.color], part('leading')] })">
      <MIcon :name="item.icon" :class="ui.leadingSymbol({ class: part('leadingSymbol') })" />
    </span>
  </DefineLeading>

  <DefineBox>
    <section
      ref="box"
      :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.inline && props.class] })"
      :aria-label="props.title"
      :aria-busy="props.loading ? 'true' : undefined"
      :data-mz-motion="props.inline ? motionAttr : undefined"
    >
      <!-- One opened: a top bar with the way back. -->
      <template v-if="current">
        <div :class="ui.header({ class: part('header') })">
          <MButton variant="text" icon="arrow_back" :aria-label="props.backLabel" data-mz-back :class="ui.back({ class: part('back') })" :ui="backUi" @click="goBack" />
          <span :class="ui.title({ class: part('title') })">{{ current.category ?? props.title }}</span>
        </div>
        <div :class="ui.body({ class: part('body') })">
          <article :key="current.id" :class="ui.detail({ class: part('detail') })">
            <div :class="ui.detailHead({ class: part('detailHead') })">
              <Leading :item="current" />
              <div :class="ui.meta({ class: ['pe-0', part('meta')] })">
                <time v-if="current.time !== undefined" :class="ui.time({ class: part('time') })" :datetime="isoOf(current.time)">{{ timeText(current.time) }}</time>
              </div>
            </div>
            <h3 :class="ui.detailTitle({ class: ['m-0', part('detailTitle')] })">
              {{ current.title }}
            </h3>
            <slot name="detail" :item="current">
              <p v-if="current.body ?? current.description" :class="ui.detailBody({ class: ['m-0', part('detailBody')] })">
                {{ current.body ?? current.description }}
              </p>
            </slot>
            <div v-if="current.actions?.length" :class="ui.detailActions({ class: part('detailActions') })">
              <MButton
                v-for="(action, index) in current.actions"
                :key="index"
                :variant="action.variant ?? (index === 0 ? 'tonal' : 'text')"
                :color="current.color && current.color !== 'neutral' ? current.color : props.color"
                :icon="action.icon"
                :href="action.href"
                :to="action.to"
                :ui="detailActionUi"
                @click="emit('action', action, current)"
              >
                {{ action.label }}
              </MButton>
            </div>
          </article>
        </div>
      </template>

      <!-- The list. -->
      <template v-else>
        <div :class="ui.header({ class: part('header') })">
          <h2 :class="ui.title({ class: ['m-0', part('title')] })">
            {{ props.title }}
          </h2>
          <div :class="ui.actions({ class: part('actions') })">
            <slot name="actions" />
            <MButton
              v-if="!props.tabs && props.markAllLabel && unread.length"
              variant="text"
              size="xs"
              :ui="markAllUi"
              @click="markRead(all)"
            >
              {{ props.markAllLabel }}
            </MButton>
          </div>
        </div>
        <MTabs
          v-if="props.tabs"
          v-model="tab"
          :color="props.color"
          :disable-animation="animationDisabled"
          :ui="tabsUi"
          :class="ui.tabs({ class: part('tabs') })"
        >
          <MTab value="all" :label="props.allLabel" :ui="tabUi" />
          <MTab value="unread" :label="props.unreadLabel" :badge="unread.length || undefined" :ui="tabUi" />
          <template v-if="props.markAllLabel && unread.length" #actions>
            <MButton variant="text" size="xs" :ui="markAllUi" @click="markRead(all)">
              {{ props.markAllLabel }}
            </MButton>
          </template>
        </MTabs>

        <MProgressBar v-if="props.loading && all.length" label="Loading" :class="ui.progress({ class: part('progress') })" :ui="progressUi" />
        <div :class="ui.body({ class: part('body') })">
          <div v-if="props.loading && !all.length" aria-hidden="true">
            <div v-for="row in props.placeholderRows" :key="row" :class="ui.skeleton({ class: part('skeleton') })">
              <MSkeleton shape="circle" :class="ui.skeletonAvatar({ class: part('skeletonAvatar') })" :ui="skeletonUi.avatar" />
              <div :class="ui.skeletonLines({ class: part('skeletonLines') })">
                <MSkeleton :class="ui.skeletonMeta({ class: part('skeletonMeta') })" :ui="skeletonUi.meta" />
                <MSkeleton :class="ui.skeletonTitle({ class: part('skeletonTitle') })" :ui="skeletonUi.title" />
                <MSkeleton :class="ui.skeletonText({ class: part('skeletonText') })" :ui="skeletonUi.text" />
              </div>
            </div>
          </div>

          <div v-else-if="isEmpty" :class="ui.empty({ class: part('empty') })">
            <MIcon :name="all.length ? 'done_all' : 'notifications_off'" :class="ui.emptySymbol({ class: part('emptySymbol') })" />
            <slot name="empty">
              {{ all.length ? props.caughtUpText : props.emptyText }}
            </slot>
          </div>

          <template v-else>
            <ul :key="tab" :class="ui.list({ class: part('list') })">
              <li v-for="item in shown" :key="item.id">
                <button
                  type="button"
                  :class="ui.item({ class: part('item') })"
                  :data-unread="isUnread(item) ? '' : undefined"
                  :data-mz-note="item.id"
                  @click="choose(item)"
                >
                  <slot name="item" :item="item">
                    <Leading :item="item" />
                    <span :class="ui.text({ class: part('text') })">
                      <span v-if="item.category || item.time !== undefined" :class="ui.meta({ class: part('meta') })">
                        <span v-if="item.category" :class="ui.category({ class: part('category') })">{{ item.category }}</span>
                        <span v-if="item.category && timeText(item.time)" aria-hidden="true">·</span>
                        <time v-if="item.time !== undefined" :class="ui.time({ class: part('time') })" :datetime="isoOf(item.time)">{{ timeText(item.time) }}</time>
                      </span>
                      <span :class="ui.itemTitle({ class: ['pe-4', part('itemTitle')] })">{{ item.title }}</span>
                      <span v-if="item.description" :class="ui.description({ class: part('description') })">{{ item.description }}</span>
                    </span>
                  </slot>
                  <span v-if="isUnread(item)" :class="ui.dot({ class: [TONE_CLASS[props.color], part('dot')] })">
                    <span class="sr-only">{{ props.unreadLabel }}</span>
                  </span>
                </button>
              </li>
            </ul>
            <div v-if="$slots.footer || props.endText" :class="ui.footer({ class: part('footer') })">
              <slot name="footer">
                {{ props.endText }}
              </slot>
            </div>
          </template>
        </div>
      </template>
    </section>
  </DefineBox>

  <Box v-if="props.inline" v-bind="$attrs" />
  <!-- The badge is beside the bell and not in it, so the bell stays the button that opens. -->
  <span v-else :class="ui.trigger({ class: [part('trigger'), props.class] })" v-bind="$attrs">
    <MPopover
      v-model:open="open"
      align="end"
      size="auto"
      :disable-animation="animationDisabled"
      :ui="popoverUi"
    >
      <template #trigger>
        <slot name="trigger" :unread="unread.length">
          <MButton variant="text" icon="notifications" :ui="bellUi" :aria-label="unread.length ? `${props.label}, ${unread.length} ${props.unreadLabel.toLowerCase()}` : props.label" />
        </slot>
      </template>
      <Box />
    </MPopover>
    <MBadge v-if="unread.length && !$slots.trigger" :label="badgeText" color="error" size="sm" :class="ui.triggerBadge({ class: part('triggerBadge') })" :ui="triggerBadgeUi" />
  </span>
</template>
