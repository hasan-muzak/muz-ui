<script setup lang="ts">
import type { NotificationAction, NotificationItem, NotificationsProps } from './notifications'
import { createReusableTemplate, useIntervalFn, useMounted, useNow } from '@vueuse/core'
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { toLength } from '../../utils/length'
import { relativeTime } from '../../utils/relative-time'
import { TONE_CLASS } from '../../utils/tone'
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
  width: '26rem',
  height: '34rem',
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
    <MAvatar v-if="item.avatar" v-bind="avatarOf(item)" size="md" class="shrink-0" />
    <span v-else-if="item.icon" :class="ui.leading({ class: [TONE_CLASS[item.color ?? props.color], part('leading')] })">
      <MIcon :name="item.icon" />
    </span>
  </DefineLeading>

  <DefineBox>
    <section
      ref="box"
      :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.inline && props.class] })"
      :style="{ width: toLength(props.width), maxHeight: toLength(props.height) }"
      :aria-label="props.title"
      :aria-busy="props.loading ? 'true' : undefined"
      :data-mz-motion="props.inline ? motionAttr : undefined"
    >
      <!-- One opened: a top bar with the way back. -->
      <template v-if="current">
        <div :class="ui.header({ class: part('header') })">
          <MButton variant="text" icon="arrow_back" :aria-label="props.backLabel" data-mz-back :class="ui.back()" @click="goBack" />
          <span :class="ui.title({ class: part('title') })">{{ current.category ?? props.title }}</span>
        </div>
        <div :class="ui.body({ class: part('body') })">
          <article :key="current.id" :class="ui.detail({ class: part('detail') })">
            <div :class="ui.detailHead()">
              <Leading :item="current" />
              <div :class="ui.meta({ class: ['pe-0', part('meta')] })">
                <time v-if="current.time !== undefined" :datetime="isoOf(current.time)">{{ timeText(current.time) }}</time>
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
                :as="action.to === undefined ? undefined : 'RouterLink'"
                :to="action.to"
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
              size="sm"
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
          :ui="{ list: ui.tabList(), actions: ui.tabActions() }"
          :class="ui.tabs({ class: part('tabs') })"
        >
          <MTab value="all" :label="props.allLabel" />
          <MTab value="unread" :label="props.unreadLabel" :badge="unread.length || undefined" />
          <template v-if="props.markAllLabel && unread.length" #actions>
            <MButton variant="text" size="sm" @click="markRead(all)">
              {{ props.markAllLabel }}
            </MButton>
          </template>
        </MTabs>

        <MProgressBar v-if="props.loading && all.length" label="Loading" class="absolute inset-x-0 z-10 -mt-1" />
        <div :class="ui.body({ class: part('body') })">
          <div v-if="props.loading && !all.length" aria-hidden="true">
            <div v-for="row in props.placeholderRows" :key="row" :class="ui.skeleton()">
              <MSkeleton class="size-10 shrink-0 rounded-pill" />
              <div class="flex grow flex-col gap-2 pt-1">
                <MSkeleton class="h-3 w-1/3" />
                <MSkeleton class="h-3.5 w-3/4" />
                <MSkeleton class="h-3 w-full" />
              </div>
            </div>
          </div>

          <div v-else-if="isEmpty" :class="ui.empty({ class: part('empty') })">
            <MIcon :name="all.length ? 'done_all' : 'notifications_off'" />
            <slot name="empty">
              {{ all.length ? props.caughtUpText : props.emptyText }}
            </slot>
          </div>

          <template v-else>
            <ul :key="tab" :class="ui.list()">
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
                    <span :class="ui.text()">
                      <span v-if="item.category || item.time !== undefined" :class="ui.meta({ class: part('meta') })">
                        <span v-if="item.category" class="truncate">{{ item.category }}</span>
                        <span v-if="item.category && timeText(item.time)" aria-hidden="true">·</span>
                        <time v-if="item.time !== undefined" class="shrink-0" :datetime="isoOf(item.time)">{{ timeText(item.time) }}</time>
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
      :ui="{ root: 'w-auto max-w-[calc(100vw-1rem)]', body: 'flex flex-col overflow-hidden p-0' }"
    >
      <template #trigger>
        <slot name="trigger" :unread="unread.length">
          <MButton variant="text" icon="notifications" :aria-label="unread.length ? `${props.label}, ${unread.length} ${props.unreadLabel.toLowerCase()}` : props.label" />
        </slot>
      </template>
      <Box />
    </MPopover>
    <MBadge v-if="unread.length && !$slots.trigger" :label="badgeText" color="error" size="sm" :class="ui.triggerBadge()" />
  </span>
</template>
