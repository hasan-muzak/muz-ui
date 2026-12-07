<script setup lang="ts">
import type { AppBarSlots } from '../app-bar/app-bar'
import type { DrawerSlots } from '../drawer/drawer'
import type { AppLayoutProps } from './app-layout'
import type { AppLayoutContext } from './context'
import { createReusableTemplate, useResizeObserver } from '@vueuse/core'
import { computed, inject, provide, ref, useId, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { MUZ_STORAGE } from '../../config'
import LayoutDrawer from '../../internal/LayoutDrawer.vue'
import { LAYOUT_BREAKPOINT_REM, LAYOUT_NARROW_ONLY, LAYOUT_WIDE_ONLY } from '../../utils/layout'
import { forwardUi } from '../../utils/ui'
import MAppBar from '../app-bar/AppBar.vue'
import { appLayoutMaterial } from './app-layout.material'
import { appLayoutNormal } from './app-layout.normal'
import { APP_LAYOUT } from './context'

const _props = withDefaults(defineProps<AppLayoutProps>(), {
  variant: 'bordered',
  headerWidth: 'content',
  breakpoint: 'lg',
  navigationLabel: 'Navigation',
  menuLabel: 'Open navigation',
  skipLabel: 'Skip to content',
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** An `MSidebar` or an `MNavigationRail`, which fold with the layout. In a drawer on a narrow layout. Receives `collapsed`. */
  navigation?: (props: { collapsed: boolean }) => unknown
  /** An `MAppBar`, with a button that opens the drawer on a narrow layout. Without it a narrow layout has one with `title`. */
  header?: () => unknown
  /** The page. It scrolls; the rest stays. */
  default?: () => unknown
  /** Below the content, such as a status bar. */
  footer?: () => unknown
}>()
/** The navigation is folded. Works without `v-model:collapsed` too, and is kept with `persist`. */
const collapsedModel = defineModel<boolean | undefined>('collapsed', { default: undefined })
/** The drawer is open, on a narrow layout. */
const drawer = defineModel<boolean>('drawer', { default: false })

const props = useDefaults(_props, 'MAppLayout')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const hasNavigation = !!slots.navigation
const recipe = useThemeRecipe({ material: appLayoutMaterial, normal: appLayoutNormal })
const ui = computed(() => recipe.value({ variant: props.variant, breakpoint: props.breakpoint, hasNavigation }))
const part = (name: keyof NonNullable<AppLayoutProps['ui']>) => props.ui?.[name]
// The app bar it draws without a `header` slot, and the drawer of the navigation on a narrow screen.
const appBarUi = computed(() => forwardUi<AppBarSlots>(props.ui, 'appBar'))
const drawerUi = computed(() => forwardUi<DrawerSlots>(props.ui, 'drawer'))

// ── Folding, kept for the next visit ──────────────────────────────────────────────────────

const storage = inject(MUZ_STORAGE, undefined)
const storageKey = computed(() => {
  const name = props.persist === true
    ? 'mz-layout'
    : props.persist || undefined
  return name && `${name}-collapsed`
})
// Read once, here: in Nuxt it is a cookie, so the server renders it too.
const stored = storageKey.value
  ? storage?.get(storageKey.value)
  : undefined
const collapsed = ref(collapsedModel.value ?? stored === '1')
watch(collapsedModel, (value) => {
  if (value !== undefined)
    collapsed.value = value
})
watch(collapsed, (value) => {
  if (collapsedModel.value !== value)
    collapsedModel.value = value
  if (storageKey.value)
    storage?.set(storageKey.value, value ? '1' : '0')
})

const context: AppLayoutContext = {
  collapsed,
  drawer,
  breakpoint: computed(() => props.breakpoint),
  hasNavigation,
  barToggles: computed(() => props.headerWidth === 'full'),
  inDrawer: false,
  menuLabel: computed(() => props.menuLabel),
}
provide(APP_LAYOUT, context)

// The drawer is for a narrow layout: grown past it, the navigation is back in its place.
const root = useTemplateRef<HTMLElement>('root')
useResizeObserver(root, ([entry]) => {
  if (!drawer.value || !entry)
    return
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  if (entry.contentRect.width >= LAYOUT_BREAKPOINT_REM[props.breakpoint] * rem)
    drawer.value = false
})

const mainId = useId()
const [DefineHeader, Header] = createReusableTemplate()
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [part('root'), props.class] })"
    data-mz-layout
    :data-collapsed="collapsed ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <DefineHeader>
      <header
        v-if="$slots.header || hasNavigation || props.title"
        :class="ui.header({ class: [!$slots.header && LAYOUT_NARROW_ONLY[props.breakpoint], part('header')] })"
      >
        <slot name="header">
          <MAppBar :title="props.title" :ui="appBarUi" />
        </slot>
      </header>
    </DefineHeader>
    <a :href="`#${mainId}`" :class="ui.skip({ class: part('skip') })">{{ props.skipLabel }}</a>
    <Header v-if="props.headerWidth === 'full'" />
    <div :class="ui.frame({ class: part('frame') })">
      <div v-if="hasNavigation" data-mz-layout-navigation :class="ui.navigation({ class: [LAYOUT_WIDE_ONLY[props.breakpoint], part('navigation')] })">
        <slot name="navigation" :collapsed="collapsed" />
      </div>
      <div :class="ui.column({ class: part('column') })">
        <div :class="ui.pane({ class: part('pane') })">
          <Header v-if="props.headerWidth === 'content'" />
          <main :id="mainId" tabindex="-1" :class="ui.main({ class: part('main') })">
            <slot />
          </main>
        </div>
        <footer v-if="$slots.footer" :class="ui.footer({ class: part('footer') })">
          <slot name="footer" />
        </footer>
      </div>
    </div>
    <LayoutDrawer v-if="hasNavigation" v-model:open="drawer" :label="props.navigationLabel" :still="animationDisabled" :ui="drawerUi">
      <slot name="navigation" :collapsed="false" />
    </LayoutDrawer>
  </div>
</template>
