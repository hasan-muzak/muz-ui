<script setup lang="ts">
import type { FeatureGridProps, FeatureItem } from './feature-grid'
import { computed, useSlots, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import FrameMarks from '../../internal/FrameMarks.vue'
import { clampTo, COL_SPAN, externalAttrs, GRID_COLUMNS, hasContent, ROW_SPAN } from '../../internal/landing'
import { useLinkResolver } from '../../internal/useLink'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { featureGridMaterial } from './feature-grid.material'
import { featureGridNormal } from './feature-grid.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FeatureGridProps>(), {
  layout: 'grid',
  columns: 3,
  level: 2,
  marks: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title and description, such as with a section header. */
  header?: () => unknown
  /** The media of a feature: a picture, a chart, a code block, a demo. Without it, `image`. */
  media?: (props: { item: FeatureItem, index: number }) => unknown
  /** Replaces the text of a cell; the media stays. */
  body?: (props: { item: FeatureItem, index: number }) => unknown
  /** Replaces a whole cell. */
  item?: (props: { item: FeatureItem, index: number }) => unknown
}>()

const props = useDefaults(_props, 'MFeatureGrid')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: featureGridMaterial, normal: featureGridNormal })
const slots = useSlots()
const resolveLink = useLinkResolver()
const grid = useTemplateRef<HTMLElement>('grid')

const lined = computed(() => look.value === 'lined' || look.value === 'contrast')
const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  centered: props.centered && props.layout === 'grid',
  bordered: props.bordered && lined.value,
}))
const columns = computed(() => props.layout === 'rows'
  ? ''
  : clampTo(GRID_COLUMNS, props.columns))
const hasHeader = computed(() => !!(slots.header || props.title || props.description))
const itemTag = computed(() => `h${props.itemLevel ?? Math.min(props.level + 1, 6)}`)

function spans(item: FeatureItem): string[] {
  return props.layout === 'bento'
    ? [
        clampTo(COL_SPAN, item.colSpan, props.columns),
        clampTo(ROW_SPAN, item.rowSpan),
      ]
    : []
}
function hasMedia(item: FeatureItem, index: number): boolean {
  if (props.layout === 'list')
    return false
  return !!item.image || (!!slots.media && hasContent(slots.media({ item, index })))
}
/** A featured cell is dark, and light in the dark band of `contrast`. */
function featuredScheme(item: FeatureItem): 'light' | 'dark' | undefined {
  if (!item.featured)
    return undefined
  return look.value === 'contrast'
    ? 'light'
    : 'dark'
}
</script>

<template>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
      :data-look="look"
      :data-layout="props.layout"
    >
      <div v-if="hasHeader" :class="ui.header({ class: props.ui?.header })">
        <slot name="header">
          <component :is="`h${props.level}`" v-if="props.title" :class="ui.title({ class: props.ui?.title })">
            {{ props.title }}
          </component>
          <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
            {{ props.description }}
          </p>
        </slot>
      </div>
      <div :class="ui.frame()">
        <ul ref="grid" role="list" :class="ui.grid({ class: [columns, props.ui?.grid] })">
          <li
            v-for="(item, index) in props.items"
            :key="index"
            :class="ui.item({ featured: !!item.featured, class: [...spans(item), props.ui?.item] })"
            :data-mz-scheme="featuredScheme(item)"
            :data-featured="item.featured ? '' : undefined"
          >
            <slot name="item" :item="item" :index="index">
              <div :class="ui.body({ featured: !!item.featured, class: props.ui?.body })">
                <slot name="body" :item="item" :index="index">
                  <span v-if="item.icon" :class="ui.icon({ class: props.ui?.icon })">
                    <MIcon :name="item.icon" />
                  </span>
                  <span v-if="item.label" :class="ui.label({ class: props.ui?.label })">{{ item.label }}</span>
                  <div v-if="props.inline" :class="ui.inline()">
                    <component :is="itemTag" :class="ui.itemTitle({ class: props.ui?.itemTitle })">
                      {{ item.title }}
                    </component>
                    {{ ' ' }}
                    <p v-if="item.description" :class="ui.itemDescription({ class: props.ui?.itemDescription })">
                      {{ item.description }}
                    </p>
                  </div>
                  <template v-else>
                    <component :is="itemTag" :class="ui.itemTitle({ class: props.ui?.itemTitle })">
                      {{ item.title }}
                    </component>
                    <p v-if="item.description" :class="ui.itemDescription({ class: props.ui?.itemDescription })">
                      {{ item.description }}
                    </p>
                  </template>
                  <component
                    :is="resolveLink(item.link.to, item.link.href)?.is"
                    v-if="item.link && resolveLink(item.link.to, item.link.href)"
                    v-bind="{ ...resolveLink(item.link.to, item.link.href)?.attrs, ...externalAttrs(item.link) }"
                    :class="ui.link({ class: props.ui?.link })"
                  >
                    {{ item.link.label }}<MIcon name="arrow_forward" class="rtl:-scale-x-100" />
                  </component>
                </slot>
              </div>
              <div v-if="hasMedia(item, index)" data-mz-media :class="ui.media({ featured: !!item.featured, class: props.ui?.media })">
                <slot name="media" :item="item" :index="index">
                  <img v-if="item.image" :src="item.image" :alt="item.imageAlt ?? ''" loading="lazy">
                </slot>
              </div>
            </slot>
          </li>
        </ul>
        <FrameMarks v-if="props.marks && lined" :target="grid" :version="props.items.length" />
      </div>
    </section>
  </MProvider>
</template>
