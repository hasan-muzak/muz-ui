<script setup lang="ts">
import type { DrawerProps } from '../drawer/drawer'
import type { PanelKind, SiteHeaderAnnouncement, SiteHeaderProps, SiteNavFeatured, SiteNavItem } from './site-header'
import { useEventListener, useResizeObserver } from '@vueuse/core'
import { NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuRoot, NavigationMenuTrigger, NavigationMenuViewport } from 'reka-ui'
import { computed, inject, onMounted, ref, shallowRef, useSlots, useTemplateRef, watch, watchEffect } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useDirection } from '../../internal/useDirection'
import { useLinkResolver } from '../../internal/useLink'
import { useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import MAccordion from '../accordion/Accordion.vue'
import MAccordionItem from '../accordion/AccordionItem.vue'
import MButton from '../button/Button.vue'
import MDrawer from '../drawer/Drawer.vue'
import MIcon from '../icon/Icon.vue'
import { LANDING_FRAME, lookMark } from '../landing-frame/landing-frame'
import MProvider from '../provider/Provider.vue'
import { itemValue, PANEL_LAYOUTS, panelKind } from './site-header'
import { siteHeaderMaterial } from './site-header.material'
import { siteHeaderNormal } from './site-header.normal'
import SiteHeaderPanel from './SiteHeaderPanel.vue'

const _props = withDefaults(defineProps<SiteHeaderProps>(), {
  brandTo: '/',
  layout: 'center',
  size: 'md',
  sticky: true,
  transparent: true,
  blur: true,
  collapse: 'lg',
  hover: true,
  menuAlign: 'center',
  openDelay: 150,
  skipDelay: 300,
  announcementDismissible: true,
  announcementCloseLabel: 'Dismiss',
  label: 'Main',
  menuLabel: 'Open menu',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone pressed the announcement's close button. `event.preventDefault()` keeps it. */
  announcementClose: [event: Event]
  /** The announcement has finished leaving. */
  announcementClosed: []
}>()
defineSlots<{
  /** Replaces the logo and the name. It is inside the link to `brandTo`. */
  'brand'?: () => unknown
  /** At the end of the bar on a wide screen, such as Sign in and a main button. Also at the bottom of the drawer, full width, unless `drawer-actions` is given. */
  'actions'?: () => unknown
  /** Beside the menu button on a narrow screen, such as one main button. */
  'narrow-actions'?: () => unknown
  /** Replaces the actions at the bottom of the drawer. */
  'drawer-actions'?: (props: { close: () => void }) => unknown
  /** Replaces the list of items in the drawer. */
  'drawer'?: (props: { close: () => void }) => unknown
  /** Replaces what the announcement says. */
  'announcement'?: (props: { close: () => void }) => unknown
  /** Replaces the featured card of every menu. */
  'featured'?: (props: { featured: SiteNavFeatured, item: SiteNavItem }) => unknown
  /** The whole menu of the item with this `value`, in place of the one from its data. An item with only this slot opens it too. `close` closes the menu, such as after a link of your own. */
  [key: `panel-${string}`]: (props: { item: SiteNavItem, close: () => void }) => unknown
}>()
/** The value of the open menu, `''` when none is. */
const value = defineModel<string>('value', { default: '' })
/** The drawer of a narrow screen is open. */
const menuOpen = defineModel<boolean>('menuOpen', { default: false })
/** The announcement is shown. It closes with its close button. */
const announcementOpen = defineModel<boolean>('announcementOpen', { default: true })

const props = useDefaults(_props, 'MSiteHeader')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const slots = useSlots()
const direction = useDirection()
const resolve = useLinkResolver()

const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
const scheme = computed(() => props.scheme ?? (look.value === 'contrast'
  ? 'dark'
  : undefined))
const layout = computed(() => props.layout ?? 'center')
const detached = computed(() => look.value === 'cards' || look.value === 'soft' || layout.value === 'pill')
/** In a landing frame, whose first section draws the line under the bar. */
const frame = inject(LANDING_FRAME, undefined)
const framed = !!frame

// ── Scroll ────────────────────────────────────────────────────────────────────────────────

const root = useTemplateRef<HTMLElement>('root')
/** The page has moved down from the top. Always false on the server and before mounting. */
const scrolled = ref(false)
/** Gone down the page with `hideOnScroll`, so the header is out of sight. */
const away = ref(false)
const scroller = shallowRef<HTMLElement | Window>()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
/** The nearest box that scrolls, or the window. */
function findScroller(element: HTMLElement | null): HTMLElement | Window {
  for (let parent = element?.parentElement; parent; parent = parent.parentElement) {
    if (/auto|scroll|overlay/.test(getComputedStyle(parent).overflowY))
      return parent
  }
  return window
}
watchEffect(() => {
  if (!mounted.value)
    return
  scroller.value = typeof props.scrollTarget === 'string'
    ? document.querySelector<HTMLElement>(props.scrollTarget) ?? window
    : props.scrollTarget ?? findScroller(root.value)
})

/** The height of the announcement, which scrolls away while the bar stays. Measured after mounting. */
const announcementHeight = ref(0)
const announcementEl = useTemplateRef<HTMLElement>('announcement')
useResizeObserver(announcementEl, ([entry]) => {
  announcementHeight.value = entry?.borderBoxSize?.[0]?.blockSize ?? entry?.contentRect.height ?? 0
})
watch(announcementEl, (element) => {
  if (!element)
    announcementHeight.value = 0
})

/** A few pixels either way are not a direction. */
const SLACK = 4
let last = 0
function onScroll(): void {
  const target = scroller.value
  if (!target)
    return
  const y = target instanceof Window
    ? target.scrollY
    : target.scrollTop
  scrolled.value = y > announcementHeight.value + 1
  let next = away.value
  const height = root.value?.offsetHeight ?? 0
  if (y <= height)
    next = false
  else if (y - last > SLACK)
    next = true
  else if (last - y > SLACK)
    next = false
  if (Math.abs(y - last) > SLACK || y <= height)
    last = y
  away.value = next
}
useEventListener(scroller, 'scroll', onScroll, { passive: true })
watch(scroller, () => onScroll())

// ── The drawer of a narrow screen ─────────────────────────────────────────────────────────

/** In rem: the container queries of `collapse`. */
const COLLAPSE_REM = { sm: 40, md: 48, lg: 64, xl: 80 } as const
useResizeObserver(root, ([entry]) => {
  if (!menuOpen.value || !entry)
    return
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  if (entry.contentRect.width >= COLLAPSE_REM[props.collapse ?? 'lg'] * rem)
    menuOpen.value = false
})
const drawerBind = computed<Partial<DrawerProps>>(() => ({
  side: 'right',
  size: 'md',
  closable: true,
  ...props.drawerProps,
  ui: {
    body: 'px-3',
    actions: 'flex-col items-stretch',
    ...props.drawerProps?.ui,
  },
}))
/** The drawer's own buttons are `text`; these are the bar's, so they keep the button's default. */
const DRAWER_ACTIONS = {
  MButton: { block: true, size: 'lg' as const, variant: 'filled' as const },
}

// ── Items ─────────────────────────────────────────────────────────────────────────────────

const items = computed(() => (props.items ?? []).map((item, index) => {
  const key = itemValue(item, index)
  const kind = panelKind(item)
  const custom = !!slots[`panel-${key}`]
  return {
    item,
    key,
    kind: kind ?? (custom ? 'columns' : undefined),
    custom,
    link: kind || custom
      ? undefined
      : resolve(item.to, item.href),
  }
}))
type Entry = typeof items.value[number]
/** One list, or two around the brand when it is in the middle. */
const lists = computed<Entry[][]>(() => {
  if (layout.value !== 'split')
    return [items.value]
  const half = Math.ceil(items.value.length / 2)
  return [
    items.value.slice(0, half),
    items.value.slice(half),
  ]
})
const brandLink = computed(() => resolve(props.brandTo))

/** Hidden while a menu or the drawer is open: the bar stays where it is used. */
const isAway = computed(() => !!props.hideOnScroll && away.value && !value.value && !menuOpen.value)

function closeMenu(): void {
  value.value = ''
}

// ── Look ──────────────────────────────────────────────────────────────────────────────────

const recipe = useThemeRecipe({ material: siteHeaderMaterial, normal: siteHeaderNormal })
const base = computed(() => ({
  look: look.value,
  layout: layout.value,
  size: props.size,
  detached: detached.value,
  framed,
  mark: frame?.mark.value ?? lookMark(look.value),
  filled: !props.transparent || scrolled.value,
  scrolled: scrolled.value,
  blur: props.blur,
  sticky: props.sticky,
  away: isAway.value,
  collapse: props.collapse,
  menuAlign: props.menuAlign,
}))
const ui = computed(() => recipe.value(base.value))
/** The parts of each kind of menu. */
const panelUi = computed(() => Object.fromEntries(PANEL_LAYOUTS.map(kind => [
  kind,
  recipe.value({ ...base.value, kind }),
])) as Record<PanelKind, typeof ui.value>)
const part = (name: keyof NonNullable<SiteHeaderProps['ui']>) => props.ui?.[name]

// ── Announcement ──────────────────────────────────────────────────────────────────────────

const announcement = computed<SiteHeaderAnnouncement | undefined>(() => typeof props.announcement === 'string'
  ? { label: props.announcement }
  : props.announcement)
const announcementLink = computed(() => announcement.value && resolve(announcement.value.to, announcement.value.href))
const hasAnnouncement = computed(() => !!slots.announcement || !!announcement.value)
function closeAnnouncement(): void {
  const request = new Event('close', { cancelable: true })
  emit('announcementClose', request)
  if (!request.defaultPrevented)
    announcementOpen.value = false
}
</script>

<template>
  <header
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[tone], part('root'), props.class] })"
    :style="announcementHeight ? { '--mz-site-announcement': `${announcementHeight}px` } : undefined"
    :data-look="look"
    :data-layout="layout"
    :data-scrolled="scrolled ? '' : undefined"
    :data-away="isAway ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <MProvider :scheme="scheme">
      <!-- Height leaves through the grid row, so nothing is measured to close it. -->
      <Transition
        :css="!animationDisabled"
        enter-active-class="transition-[grid-template-rows,opacity] motion-200 ease-standard"
        enter-from-class="grid-rows-[0fr]! opacity-0!"
        leave-active-class="pointer-events-none transition-[grid-template-rows,opacity] motion-200 ease-standard"
        leave-to-class="grid-rows-[0fr]! opacity-0!"
        @after-leave="emit('announcementClosed')"
      >
        <div
          v-if="hasAnnouncement && announcementOpen"
          ref="announcement"
          :class="ui.announcement({ class: part('announcement') })"
        >
          <div class="min-h-0 overflow-hidden">
            <div :class="ui.announcementInner()">
              <slot name="announcement" :close="closeAnnouncement">
                <template v-if="announcement">
                  <span v-if="announcement.badge" :class="ui.announcementBadge()">{{ announcement.badge }}</span>
                  <span :class="ui.announcementText()">
                    <MIcon v-if="announcement.icon" :name="announcement.icon" class="me-1.5 align-[-0.1875rem]" />
                    <template v-if="announcementLink && !announcement.linkLabel">
                      <component :is="announcementLink.is" v-bind="announcementLink.attrs" :class="ui.announcementLink()">
                        {{ announcement.label }}
                        <MIcon name="arrow_forward" />
                      </component>
                    </template>
                    <template v-else>
                      {{ announcement.label }}
                      <component
                        :is="announcementLink.is"
                        v-if="announcementLink"
                        v-bind="announcementLink.attrs"
                        :class="ui.announcementLink({ class: 'ms-1.5' })"
                      >
                        {{ announcement.linkLabel }}
                        <MIcon name="arrow_forward" />
                      </component>
                    </template>
                  </span>
                </template>
              </slot>
              <MButton
                v-if="props.announcementDismissible"
                variant="text"
                size="sm"
                icon="close"
                color="primary"
                :aria-label="props.announcementCloseLabel"
                :disable-animation="animationDisabled"
                :class="ui.announcementClose({ class: 'text-current' })"
                @click="closeAnnouncement"
              />
            </div>
          </div>
        </div>
      </Transition>

      <div :class="ui.shell()">
        <div :class="ui.bar({ class: part('bar') })">
          <span :class="ui.tint()" aria-hidden="true" />
          <NavigationMenuRoot
            v-model="value"
            as="nav"
            :aria-label="props.label"
            :dir="direction"
            :delay-duration="props.openDelay"
            :skip-delay-duration="props.skipDelay"
            :disable-hover-trigger="!props.hover"
            :class="ui.container({ class: part('container') })"
          >
            <MButton
              v-if="layout === 'split'"
              variant="text"
              icon="menu"
              color="primary"
              :aria-label="props.menuLabel"
              aria-haspopup="dialog"
              :aria-expanded="menuOpen"
              :disable-animation="animationDisabled"
              :class="ui.menu({ class: ['col-start-1 row-start-1 -ms-1.5 me-0 self-center justify-self-start text-on-surface', part('menu')] })"
              @click="menuOpen = true"
            />

            <component
              :is="brandLink?.is ?? 'span'"
              v-bind="brandLink?.attrs"
              :class="ui.brand({ class: part('brand') })"
            >
              <slot name="brand">
                <MIcon v-if="props.logo" :name="props.logo" />
                <span v-if="props.brand">{{ props.brand }}</span>
              </slot>
            </component>

            <div
              v-for="(list, index) in lists"
              :key="index"
              :class="ui.navArea({ class: [layout === 'split' && 'justify-self-start', index === 1 && 'col-start-3'] })"
            >
              <NavigationMenuList :class="ui.list({ class: part('list') })">
                <NavigationMenuItem v-for="entry in list" :key="entry.key" :value="entry.key">
                  <template v-if="entry.kind">
                    <NavigationMenuTrigger :class="ui.trigger({ class: part('trigger') })">
                      {{ entry.item.label }}
                      <span v-if="entry.item.badge" :class="ui.badge()">{{ entry.item.badge }}</span>
                      <MIcon name="expand_more" :class="ui.chevron()" />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent :class="panelUi[entry.kind].panel({ class: part('panel') })">
                      <slot :name="`panel-${entry.key}`" :item="entry.item" :close="closeMenu">
                        <SiteHeaderPanel
                          :item="entry.item"
                          :kind="entry.kind"
                          :ui="panelUi[entry.kind]"
                          :parts="props.ui"
                          :disable-animation="props.disableAnimation"
                        >
                          <template v-if="$slots.featured" #featured="scope">
                            <slot name="featured" v-bind="scope" />
                          </template>
                        </SiteHeaderPanel>
                      </slot>
                    </NavigationMenuContent>
                  </template>
                  <NavigationMenuLink v-else as-child :active="entry.item.active || undefined">
                    <component
                      :is="entry.link?.is ?? 'span'"
                      v-bind="entry.link?.attrs"
                      :class="ui.trigger({ class: part('link') })"
                    >
                      {{ entry.item.label }}
                      <span v-if="entry.item.badge" :class="ui.badge()">{{ entry.item.badge }}</span>
                    </component>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
              <NavigationMenuIndicator v-if="layout !== 'split'" :class="ui.indicator({ class: part('indicator') })" />
            </div>

            <div :class="ui.end()">
              <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
                <slot name="actions" />
              </div>
              <div v-if="$slots['narrow-actions']" :class="ui.narrowActions()">
                <slot name="narrow-actions" />
              </div>
              <MButton
                v-if="layout !== 'split'"
                variant="text"
                icon="menu"
                color="primary"
                :aria-label="props.menuLabel"
                aria-haspopup="dialog"
                :aria-expanded="menuOpen"
                :disable-animation="animationDisabled"
                :class="ui.menu({ class: ['text-on-surface', part('menu')] })"
                @click="menuOpen = true"
              />
            </div>

            <span :class="ui.mark({ class: '-left-px' })" aria-hidden="true" />
            <span :class="ui.mark({ class: '-right-px' })" aria-hidden="true" />

            <NavigationMenuViewport avoid-clipping :class="ui.viewport({ class: part('viewport') })" />
          </NavigationMenuRoot>
        </div>
      </div>

      <MDrawer v-model:open="menuOpen" :title="props.brand ?? props.menuLabel" v-bind="drawerBind" :disable-animation="props.disableAnimation">
        <template #title>
          <span class="flex items-center gap-2 [--mz-icon-size:1.25rem]">
            <slot name="brand">
              <MIcon v-if="props.logo" :name="props.logo" />
              <span v-if="props.brand">{{ props.brand }}</span>
            </slot>
          </span>
        </template>
        <template #default="{ close }">
          <slot name="drawer" :close="close">
            <MAccordion
              variant="text"
              multiple
              :disable-animation="props.disableAnimation"
              :ui="{ trigger: 'px-3', title: 'text-sm/5', body: 'px-0 pb-3 [&_a]:font-normal [&_a]:no-underline' }"
            >
              <template v-for="entry in items" :key="entry.key">
                <MAccordionItem v-if="entry.kind && !entry.custom" :value="entry.key" :title="entry.item.label" :icon="entry.item.icon">
                  <template v-for="(group, index) in [...(entry.item.links ? [{ links: entry.item.links }] : []), ...(entry.item.groups ?? []), ...(entry.item.footer?.links ? [{ label: entry.item.footer.label, links: entry.item.footer.links }] : [])]" :key="index">
                    <div v-if="'label' in group && group.label" class="px-3 pt-2 pb-1 text-[0.6875rem]/4 font-medium text-muted">
                      {{ group.label }}
                    </div>
                    <component
                      :is="resolve(link.to, link.href)?.is ?? 'span'"
                      v-for="link in group.links"
                      :key="link.label"
                      v-bind="resolve(link.to, link.href)?.attrs"
                      :data-active="link.active ? '' : undefined"
                      class="flex min-h-11 items-center gap-3 rounded-md px-3 py-1.5 text-xs/4 text-on-surface focus-ring transition-colors motion-150 hover:bg-row-hover current:bg-row-selected current:font-medium [--mz-icon-size:1rem]"
                      @click="close"
                    >
                      <MIcon v-if="link.icon" :name="link.icon" class="text-on-surface-variant" />
                      {{ link.label }}
                      <span v-if="link.badge" :class="ui.badge()">{{ link.badge }}</span>
                    </component>
                  </template>
                </MAccordionItem>
                <component
                  :is="entry.link.is"
                  v-else-if="entry.link"
                  v-bind="entry.link.attrs"
                  :data-active="entry.item.active ? '' : undefined"
                  class="flex min-h-11 items-center gap-3 border-t border-outline-variant px-3 text-sm/5 font-medium text-on-surface focus-ring transition-colors motion-150 first:border-t-0 hover:bg-row-hover current:bg-row-selected [--mz-icon-size:1.25rem]"
                  @click="close"
                >
                  <MIcon v-if="entry.item.icon" :name="entry.item.icon" class="text-on-surface-variant" />
                  {{ entry.item.label }}
                  <span v-if="entry.item.badge" :class="ui.badge()">{{ entry.item.badge }}</span>
                </component>
              </template>
            </MAccordion>
          </slot>
        </template>
        <template v-if="$slots['drawer-actions'] || $slots.actions" #actions="{ close }">
          <MProvider local :defaults="DRAWER_ACTIONS">
            <slot name="drawer-actions" :close="close">
              <slot name="actions" />
            </slot>
          </MProvider>
        </template>
      </MDrawer>
    </MProvider>
  </header>
</template>
