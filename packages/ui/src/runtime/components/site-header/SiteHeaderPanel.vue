<script setup lang="ts">
import type { PanelKind, SiteHeaderSlots, SiteNavFeatured, SiteNavItem, SiteNavLink } from './site-header'
import type { siteHeaderMaterial } from './site-header.material'
import { NavigationMenuLink } from 'reka-ui'
import { computed } from 'vue'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useLinkResolver } from '../../internal/useLink'
import MIcon from '../icon/Icon.vue'

/**
 * The inside of one menu of `MSiteHeader`, from its data: a list, columns, a featured card
 * beside links, or a grid of tiles, and the footer row. Not exported.
 */
const props = defineProps<{
  item: SiteNavItem
  kind: PanelKind
  ui: ReturnType<typeof siteHeaderMaterial>
  parts?: SiteHeaderSlots
  disableAnimation?: boolean
}>()
defineSlots<{
  /** Replaces the featured card. */
  featured?: (props: { featured: SiteNavFeatured, item: SiteNavItem }) => unknown
}>()

useMotionSetting(props)
const resolve = useLinkResolver()

/** A list's links, or every group's. Columns keep their groups; the other layouts have one. */
const groups = computed(() => {
  if (props.kind === 'list') {
    return [
      { links: props.item.links ?? [] },
    ]
  }
  if (props.kind === 'columns')
    return props.item.groups ?? []
  return [
    {
      links: (props.item.groups ?? []).flatMap(group => group.links),
    },
  ]
})

function linkOf(link: { to?: string | object, href?: string, external?: boolean }) {
  const resolved = resolve(link.to, link.href)
  if (!resolved)
    return { is: 'span', attrs: {} }
  return {
    is: resolved.is,
    attrs: link.external
      ? { ...resolved.attrs, target: '_blank', rel: 'noopener noreferrer' }
      : resolved.attrs,
  }
}
function isActive(link: SiteNavLink): boolean | undefined {
  return link.active || undefined
}
</script>

<template>
  <div :class="props.ui.body()">
    <div v-for="(group, index) in groups" :key="index" :class="props.ui.group()">
      <div v-if="'label' in group && group.label" :class="props.ui.groupLabel()">
        {{ group.label }}
      </div>
      <ul :class="props.ui.groupLinks()">
        <li v-for="link in group.links" :key="link.label" class="contents">
          <NavigationMenuLink as-child :active="isActive(link)">
            <component :is="linkOf(link).is" v-bind="linkOf(link).attrs" :class="props.ui.panelLink({ class: props.parts?.panelLink })">
              <span v-if="link.icon" :class="props.ui.panelIcon()">
                <MIcon :name="link.icon" />
              </span>
              <span :class="props.ui.panelText()">
                <span :class="props.ui.panelTitle()">
                  {{ link.label }}
                  <span v-if="link.badge" :class="props.ui.badge()">{{ link.badge }}</span>
                  <MIcon v-if="link.external" name="arrow_outward" class="text-on-surface-variant" />
                </span>
                <span v-if="link.description" :class="props.ui.panelDescription()">{{ link.description }}</span>
              </span>
            </component>
          </NavigationMenuLink>
        </li>
      </ul>
    </div>

    <template v-if="props.item.featured && props.kind !== 'list'">
      <slot name="featured" :featured="props.item.featured" :item="props.item">
        <NavigationMenuLink as-child>
          <component
            :is="linkOf(props.item.featured).is"
            v-bind="linkOf(props.item.featured).attrs"
            :class="props.ui.featured({ class: props.parts?.featured })"
          >
            <img v-if="props.item.featured.image" :src="props.item.featured.image" alt="" :class="props.ui.featuredMedia()">
            <span v-else-if="props.item.featured.icon" :class="props.ui.featuredIcon()">
              <MIcon :name="props.item.featured.icon" />
            </span>
            <span :class="props.ui.featuredTitle()">{{ props.item.featured.title }}</span>
            <span v-if="props.item.featured.description" :class="props.ui.featuredDescription()">{{ props.item.featured.description }}</span>
            <span v-if="props.item.featured.label" :class="props.ui.featuredLabel()">
              {{ props.item.featured.label }}
              <MIcon name="arrow_forward" />
            </span>
          </component>
        </NavigationMenuLink>
      </slot>
    </template>
  </div>

  <div v-if="props.kind !== 'list' && (props.item.footer?.label || props.item.footer?.links?.length)" :class="props.ui.footer({ class: props.parts?.footer })">
    <span v-if="props.item.footer.label" :class="props.ui.footerLabel()">{{ props.item.footer.label }}</span>
    <NavigationMenuLink v-for="link in props.item.footer.links" :key="link.label" as-child :active="isActive(link)">
      <component :is="linkOf(link).is" v-bind="linkOf(link).attrs" :class="props.ui.footerLink()">
        <MIcon v-if="link.icon" :name="link.icon" />
        {{ link.label }}
        <MIcon v-if="link.external" name="arrow_outward" />
      </component>
    </NavigationMenuLink>
  </div>
</template>
