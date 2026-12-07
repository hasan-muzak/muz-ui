<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { AppBarProps } from './app-bar'
import { computed, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { LAYOUT_NARROW_ONLY } from '../../utils/layout'
import { forwardUi } from '../../utils/ui'
import { APP_LAYOUT } from '../app-layout/context'
import MButton from '../button/Button.vue'
import { appBarMaterial } from './app-bar.material'
import { appBarNormal } from './app-bar.normal'

const _props = withDefaults(defineProps<AppBarProps>(), { disableAnimation: undefined })
defineSlots<{
  /** Replaces the title, such as with a breadcrumb or a search. */
  default?: () => unknown
  /** Replaces the button that opens the navigation, such as with a logo or a way back. */
  leading?: () => unknown
  /** Buttons at the end, such as help, notifications and who is signed in. */
  actions?: () => unknown
}>()

const props = useDefaults(_props, 'MAppBar')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: appBarMaterial, normal: appBarNormal })
const ui = computed(() => recipe.value())
const part = (name: keyof NonNullable<AppBarProps['ui']>) => props.ui?.[name]
// The button's own parts; its root is this one's `menu`, given as its class.
const menuUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'menu'),
  root: undefined,
}))

/** In a layout with a navigation, a narrow layout opens it from here. */
const layout = inject(APP_LAYOUT, null)
const hasMenu = computed(() => !!layout?.hasNavigation && !layout.inDrawer)
/** Across the navigation it folds it on a wide layout too, as the menu button of a mail app. */
const toggles = computed(() => !!layout?.barToggles.value)
function onMenu(event: MouseEvent): void {
  // Wide or narrow is CSS, by the layout's width: the navigation is shown or not.
  const navigation = (event.currentTarget as HTMLElement).closest('[data-mz-layout]')?.querySelector<HTMLElement>('[data-mz-layout-navigation]')
  const wide = !!navigation && getComputedStyle(navigation).display !== 'none'
  if (toggles.value && wide)
    layout!.collapsed.value = !layout!.collapsed.value
  else
    layout!.drawer.value = true
}
</script>

<template>
  <div :class="ui.root({ class: [part('root'), props.class] })" :data-mz-motion="motionAttr">
    <slot name="leading">
      <MButton
        v-if="hasMenu"
        variant="text"
        icon="menu"
        :disable-animation="animationDisabled"
        :aria-label="props.menuLabel ?? layout!.menuLabel.value"
        :aria-haspopup="toggles ? undefined : 'dialog'"
        :aria-expanded="toggles ? undefined : layout!.drawer.value"
        :class="ui.menu({ class: [!toggles && LAYOUT_NARROW_ONLY[layout!.breakpoint.value], part('menu')] })"
        :ui="menuUi"
        @click="onMenu"
      />
    </slot>
    <div :class="ui.title({ class: part('title') })">
      <slot>{{ props.title }}</slot>
    </div>
    <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
      <slot name="actions" />
    </div>
  </div>
</template>
