<script setup lang="ts">
import type { BreadcrumbItem, BreadcrumbProps } from './breadcrumb'
import { computed, resolveDynamicComponent } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import MIcon from '../icon/Icon.vue'
import MMenu from '../menu/Menu.vue'
import MRipple from '../ripple/Ripple.vue'
import { breadcrumbMaterial } from './breadcrumb.material'
import { breadcrumbNormal } from './breadcrumb.normal'

const _props = withDefaults(defineProps<BreadcrumbProps>(), {
  separator: 'arrow',
  moreLabel: 'Show more',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the text of each page. */
  label?: (props: { item: BreadcrumbItem, index: number, current: boolean }) => unknown
  /** After each page, such as a menu to change to another project. */
  after?: (props: { item: BreadcrumbItem, index: number, current: boolean }) => unknown
  /** Replaces what is between the pages. */
  separator?: () => unknown
}>()

const props = useDefaults(_props, 'MBreadcrumb')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: breadcrumbMaterial, normal: breadcrumbNormal })
const ui = computed(() => recipe.value({ size: props.size }))

const RouterLink = resolveDynamicComponent('RouterLink')

const entries = computed(() => {
  const items = props.items ?? []
  const all = items.map((item, index) => ({ item, index, current: index === items.length - 1 }))
  const hidden = props.max === undefined
    ? 0
    : all.length - Math.max(2, props.max)
  // A menu with one page in it takes as much room as the page.
  return hidden > 1
    ? [
        all[0]!,
        {
          hidden: items.slice(1, hidden + 1),
        },
        ...all.slice(hidden + 1),
      ]
    : all
})

/** The page that is shown now is not a link to itself. */
function linkOf(item: BreadcrumbItem, current: boolean): { is: string | object, [key: string]: unknown } {
  if (current)
    return { 'is': 'span', 'aria-current': 'page' }
  if (item.to !== undefined) {
    return typeof RouterLink === 'string'
      ? {
          is: 'a',
          href: String(item.to),
        }
      // It would say that it is the current page as well, on a page below it.
      : { is: RouterLink as object, to: item.to, ariaCurrentValue: 'false' }
  }
  return item.href === undefined
    ? { is: 'span' }
    : { is: 'a', href: item.href }
}
</script>

<template>
  <nav aria-label="Breadcrumb" :class="ui.root({ class: [props.ui?.root, props.class] })" :data-mz-motion="motionAttr">
    <ol role="list" :class="ui.list({ class: props.ui?.list })">
      <li v-for="(entry, position) in entries" :key="'hidden' in entry ? 'more' : entry.index" :class="ui.item({ class: props.ui?.item })">
        <span v-if="position" aria-hidden="true" :class="ui.separator({ class: props.ui?.separator })">
          <slot name="separator">
            <MIcon v-if="props.separator === 'arrow'" name="chevron_right" />
            <template v-else>{{ props.separator === 'dot' ? '·' : '/' }}</template>
          </slot>
        </span>
        <MMenu v-if="'hidden' in entry" :items="entry.hidden.map(item => ({ title: item.label, icon: item.icon, to: item.to, href: item.href }))">
          <template #trigger>
            <button type="button" :aria-label="props.moreLabel" :class="ui.more({ class: props.ui?.more })">
              <MRipple />
              <MIcon name="more_horiz" />
            </button>
          </template>
        </MMenu>
        <template v-else>
          <component v-bind="linkOf(entry.item, entry.current)" :is="linkOf(entry.item, entry.current).is" :class="ui.link({ class: props.ui?.link })">
            <MIcon v-if="entry.item.icon" :name="entry.item.icon" :class="ui.icon({ class: props.ui?.icon })" />
            <span :class="entry.item.iconOnly && entry.item.icon ? 'sr-only' : ui.label({ class: props.ui?.label })"><slot name="label" v-bind="entry">{{ entry.item.label }}</slot></span>
          </component>
          <slot name="after" v-bind="entry" />
        </template>
      </li>
    </ol>
  </nav>
</template>
