<script setup lang="ts">
import type { FeatureGridProps, FeatureItem } from './feature-grid'
import { createReusableTemplate } from '@vueuse/core'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { computed, useSlots, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import FrameMarks from '../../internal/FrameMarks.vue'
import { clampTo, COL_SPAN, externalAttrs, GRID_COLUMNS, hasContent, ROW_SPAN, WIDE_COL_SPAN, WIDE_COLUMNS } from '../../internal/landing'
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
  mediaPlacement: 'end',
  itemSize: 'md',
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
/** `showcase`: the index of the open feature. */
const active = defineModel<number>('active', { default: 0 })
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
  itemSize: props.itemSize,
}))
/** Five and six columns are for cells of text, which need the whole width on a phone. */
const wide = computed(() => props.columns > 4)
const columns = computed(() => props.layout === 'rows' || props.layout === 'showcase'
  ? ''
  : clampTo(wide.value ? WIDE_COLUMNS : GRID_COLUMNS, props.columns))
const between = computed(() => props.mediaPlacement === 'between' && props.layout !== 'list' && props.layout !== 'showcase')
/** Reka's tabs take strings. */
const activeValue = computed({
  get: () => String(active.value),
  set: (value: string | number) => { active.value = Number(value) },
})
const hasHeader = computed(() => !!(slots.header || props.title || props.description))
const itemTag = computed(() => `h${props.itemLevel ?? Math.min(props.level + 1, 6)}`)

function spans(item: FeatureItem): string[] {
  return props.layout === 'bento'
    ? [
        clampTo(wide.value ? WIDE_COL_SPAN : COL_SPAN, item.colSpan, props.columns),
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

const [DefineRest, ReuseRest] = createReusableTemplate<{ item: FeatureItem, linkOnly?: boolean }>()
</script>

<template>
  <DefineRest v-slot="{ item, linkOnly }">
    <p v-if="item.description && !linkOnly" :class="ui.itemDescription({ class: props.ui?.itemDescription })">
      {{ item.description }}
    </p>
    <component
      :is="resolveLink(item.link.to, item.link.href)?.is"
      v-if="item.link && resolveLink(item.link.to, item.link.href)"
      v-bind="{ ...resolveLink(item.link.to, item.link.href)?.attrs, ...externalAttrs(item.link) }"
      :class="ui.link({ class: props.ui?.link })"
    >
      {{ item.link.label }}<MIcon name="arrow_forward" class="rtl:-scale-x-100" />
    </component>
  </DefineRest>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
      :data-look="look"
      :data-layout="props.layout"
    >
      <div v-if="hasHeader" :class="ui.header({ class: [$slots.header && 'max-w-none', props.ui?.header] })">
        <slot name="header">
          <component :is="`h${props.level}`" v-if="props.title" :class="ui.title({ class: props.ui?.title })">
            {{ props.title }}
          </component>
          <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
            {{ props.description }}
          </p>
        </slot>
      </div>
      <TabsRoot v-if="props.layout === 'showcase'" v-model="activeValue" orientation="vertical" :class="ui.showcase({ class: props.ui?.showcase })">
        <TabsList :class="ui.tabs({ class: props.ui?.tabs })">
          <div
            v-for="(item, index) in props.items"
            :key="index"
            :data-active="index === active ? '' : undefined"
            :class="ui.tab({ class: props.ui?.tab })"
          >
            <component :is="itemTag" class="contents">
              <TabsTrigger :value="String(index)" :class="ui.tabTrigger({ class: props.ui?.tabTrigger })">
                <MIcon v-if="item.icon" :name="item.icon" />
                {{ item.title }}
              </TabsTrigger>
            </component>
            <div v-if="index === active && (item.description || item.link || $slots.body)" :class="ui.tabBody({ class: props.ui?.tabBody })">
              <slot name="body" :item="item" :index="index">
                <ReuseRest :item="item" />
              </slot>
            </div>
          </div>
        </TabsList>
        <TabsContent
          v-for="(item, index) in props.items"
          :key="index"
          :value="String(index)"
          data-mz-media
          :class="ui.panel({ class: props.ui?.panel })"
        >
          <slot name="media" :item="item" :index="index">
            <img v-if="item.image" :src="item.image" :alt="item.imageAlt ?? ''" loading="lazy">
          </slot>
        </TabsContent>
      </TabsRoot>
      <div v-else :class="ui.frame()">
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
                    <ReuseRest v-if="!between" :item="item" />
                  </template>
                  <ReuseRest v-if="props.inline && !between" :item="item" link-only />
                </slot>
              </div>
              <div v-if="hasMedia(item, index)" data-mz-media :class="ui.media({ featured: !!item.featured, class: props.ui?.media })">
                <slot name="media" :item="item" :index="index">
                  <img v-if="item.image" :src="item.image" :alt="item.imageAlt ?? ''" loading="lazy">
                </slot>
              </div>
              <div v-if="between && (item.description || item.link)" :class="ui.foot({ class: props.ui?.foot })">
                <ReuseRest :item="item" />
              </div>
            </slot>
          </li>
        </ul>
        <FrameMarks v-if="props.marks && lined" :target="grid" :version="props.items.length" />
      </div>
    </section>
  </MProvider>
</template>
