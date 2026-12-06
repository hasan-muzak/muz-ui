<script setup lang="ts">
import type { TestimonialItem, TestimonialsProps } from './testimonials'
import { createReusableTemplate, useEventListener } from '@vueuse/core'
import { computed, useSlots, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import FrameMarks from '../../internal/FrameMarks.vue'
import { BRAND_NAMES, clampTo, externalAttrs, GRID_COLUMNS, hasContent } from '../../internal/landing'
import LandingLogo from '../../internal/LandingLogo'
import Marquee from '../../internal/Marquee.vue'
import Rating from '../../internal/Rating.vue'
import { useLinkResolver } from '../../internal/useLink'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import MAvatar from '../avatar/Avatar.vue'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { TESTIMONIALS_MESSAGES } from './testimonials'
import { testimonialsMaterial } from './testimonials.material'
import { testimonialsNormal } from './testimonials.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TestimonialsProps>(), {
  layout: 'grid',
  columns: 3,
  level: 2,
  duration: 50,
  height: 576,
  marks: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title and description, such as with a section header. */
  header?: () => unknown
  /** Media of a quote, such as the thumbnail of a video. Beside the quote in `single` and `carousel`, above it elsewhere. Render nothing for a quote without. */
  media?: (props: { item: TestimonialItem, index: number }) => unknown
  /** Replaces the author of a quote. */
  author?: (props: { item: TestimonialItem, index: number }) => unknown
  /** Replaces a whole quote. */
  item?: (props: { item: TestimonialItem, index: number }) => unknown
}>()
/** The quote shown by the carousel, from 0. */
const current = defineModel<number>('current', { default: 0 })

const props = useDefaults(_props, 'MTestimonials')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: testimonialsMaterial, normal: testimonialsNormal })
const slots = useSlots()
const resolveLink = useLinkResolver()
const grid = useTemplateRef<HTMLElement>('grid')
const scroller = useTemplateRef<HTMLElement>('slides')
const t = computed(() => ({
  ...TESTIMONIALS_MESSAGES,
  ...props.messages,
}))

const lined = computed(() => look.value === 'lined' || look.value === 'contrast')
const big = computed(() => props.layout === 'single' || props.layout === 'carousel')
const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  bordered: props.bordered && lined.value,
}))
const hasHeader = computed(() => !!(slots.header || props.title || props.description))
const MASONRY: Record<number, string> = {
  2: 'columns-1 @2xl:columns-2',
  3: 'columns-1 @2xl:columns-2 @4xl:columns-3',
  4: 'columns-1 @2xl:columns-2 @4xl:columns-4',
}
const gridClass = computed(() => {
  switch (props.layout) {
    case 'grid':
    case 'marquee':
      return clampTo(GRID_COLUMNS, props.columns)
    case 'masonry':
      return MASONRY[props.columns] ?? MASONRY[3]
    default:
      return ''
  }
})
/** Columns of the marquee: quotes dealt one at a time. Those after the first show once there is room. */
const columns = computed(() => {
  const count = Math.max(1, Math.min(props.columns, props.items.length || 1))
  const out: TestimonialItem[][] = Array.from({ length: count }, () => [])
  props.items.forEach((item, i) => out[i % count]!.push(item))
  return out
})
const COLUMN_SHOWN = [
  '',
  'hidden @2xl:block',
  'hidden @4xl:block',
  'hidden @4xl:block',
]

function hasMedia(item: TestimonialItem, index: number): boolean {
  return !!slots.media && hasContent(slots.media({ item, index }))
}
function isPost(item: TestimonialItem): boolean {
  return !!item.platform
}
function featuredScheme(item: TestimonialItem): 'light' | 'dark' | undefined {
  if (!item.featured)
    return undefined
  return look.value === 'contrast'
    ? 'light'
    : 'dark'
}
function link(item: TestimonialItem) {
  return item.link && resolveLink(item.link.to, item.link.href)
}
function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
}

// The carousel: a row that snaps, which the arrows, the dots and a swipe move.
function go(index: number): void {
  const count = props.items.length
  if (!count)
    return
  current.value = (index + count) % count
}
function indexInView(): number | undefined {
  const el = scroller.value
  if (!el || !el.clientWidth)
    return undefined
  return Math.round(Math.abs(el.scrollLeft) / el.clientWidth)
}
useEventListener(scroller, 'scroll', () => {
  const index = indexInView()
  if (index !== undefined && index !== current.value)
    current.value = index
}, { passive: true })
watch(current, (index) => {
  if (indexInView() === index)
    return
  const slide = scroller.value?.children[index] as HTMLElement | undefined
  slide?.scrollIntoView({
    behavior: animationDisabled.value ? 'instant' : 'smooth',
    block: 'nearest',
    inline: 'start',
  })
})

const [DefineItem, ReuseItem] = createReusableTemplate<{ item: TestimonialItem, index: number, tag?: string }>()
</script>

<template>
  <DefineItem v-slot="{ item, index, tag }">
    <component
      :is="tag ?? 'figure'"
      v-for="beside in [big && hasMedia(item, index)]"
      :key="String(beside)"
      :class="ui.item({ post: isPost(item), featured: !!item.featured, beside, class: props.ui?.item })"
      :data-mz-scheme="featuredScheme(item)"
      :data-featured="item.featured ? '' : undefined"
    >
      <slot name="item" :item="item" :index="index">
        <div v-if="isPost(item)" :class="ui.top()">
          <MAvatar :src="item.avatar" :name="item.name" size="md" color="inherit" variant="outlined" />
          <div :class="ui.who({ beside })">
            <span :class="ui.name({ class: props.ui?.name })">{{ item.name }}</span>
            <span v-if="item.handle" :class="ui.role({ class: props.ui?.role })">{{ item.handle }}</span>
          </div>
          <span :class="ui.platform()">
            <LandingLogo :logo="item.platform" />
            <span class="sr-only">{{ format(t.postedOn, { platform: BRAND_NAMES[item.platform!] ?? item.platform! }) }}</span>
          </span>
        </div>
        <div v-else-if="big && item.logo" :class="ui.logo({ class: props.ui?.logo })">
          <LandingLogo :logo="item.logo" />
          <span class="sr-only">{{ item.company }}</span>
        </div>
        <div v-if="!big && hasMedia(item, index)" :class="ui.media({ beside, class: props.ui?.media })">
          <slot name="media" :item="item" :index="index" />
        </div>
        <Rating v-if="item.rating !== undefined" :value="item.rating" :label="t.rating" />
        <blockquote :class="ui.quote({ post: isPost(item), class: props.ui?.quote })">
          <p>{{ item.quote }}</p>
        </blockquote>
        <div v-if="item.metric" :class="ui.metric({ beside, class: props.ui?.metric })">
          <span :class="ui.metricValue()">{{ item.metric.value }}</span>
          <span :class="ui.metricLabel()">{{ item.metric.label }}</span>
        </div>
        <component
          :is="link(item)!.is"
          v-if="link(item)"
          v-bind="{ ...link(item)!.attrs, ...externalAttrs(item.link!) }"
          :class="ui.link()"
        >
          {{ item.link!.label }}<MIcon name="arrow_forward" class="rtl:-scale-x-100" />
        </component>
        <time v-if="isPost(item) && item.date" :datetime="item.datetime" :class="ui.date()">{{ item.date }}</time>
        <figcaption v-if="!isPost(item)" :class="ui.author({ beside, class: props.ui?.author })">
          <slot name="author" :item="item" :index="index">
            <MAvatar :src="item.avatar" :name="item.name" :size="big ? 'lg' : 'md'" color="inherit" variant="outlined" />
            <div :class="ui.who({ beside })">
              <span :class="ui.name({ class: props.ui?.name })">{{ item.name }}</span>
              <span v-if="item.role || item.company" :class="ui.role({ class: props.ui?.role })">
                {{ [item.role, item.company].filter(Boolean).join(', ') }}
              </span>
            </div>
          </slot>
        </figcaption>
        <div v-if="big && hasMedia(item, index)" :class="ui.media({ beside, class: ['@3xl:order-first', props.ui?.media] })">
          <slot name="media" :item="item" :index="index" />
        </div>
      </slot>
    </component>
  </DefineItem>

  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :style="{ '--mz-marquee-h': toLength(props.height) }"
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

      <div :class="ui.frame()">
        <div v-if="props.layout === 'single'">
          <ReuseItem v-if="props.items[0]" :item="props.items[0]" :index="0" />
        </div>

        <div
          v-else-if="props.layout === 'carousel'"
          role="region"
          aria-roledescription="carousel"
          :aria-label="t.carousel"
        >
          <div ref="slides" :class="ui.slides()">
            <div
              v-for="(item, index) in props.items"
              :key="index"
              role="group"
              aria-roledescription="slide"
              :aria-label="format(t.slide, { index: index + 1, count: props.items.length })"
              :inert="index !== current || undefined"
              :class="ui.slide()"
            >
              <ReuseItem :item="item" :index="index" />
            </div>
          </div>
          <div v-if="props.items.length > 1" :class="ui.controls({ class: props.ui?.controls })">
            <MButton variant="outlined" size="sm" icon="arrow_back" :aria-label="t.previous" class="rtl:[&_[data-mz-icon]]:-scale-x-100" @click="go(current - 1)" />
            <div :class="ui.dots()">
              <button
                v-for="(_, index) in props.items"
                :key="index"
                type="button"
                :aria-label="format(t.goTo, { index: index + 1 })"
                :aria-current="index === current ? 'true' : undefined"
                :data-active="index === current ? '' : undefined"
                :class="ui.dot()"
                @click="go(index)"
              />
            </div>
            <MButton variant="outlined" size="sm" icon="arrow_forward" :aria-label="t.next" class="rtl:[&_[data-mz-icon]]:-scale-x-100" @click="go(current + 1)" />
          </div>
        </div>

        <div v-else-if="props.layout === 'marquee'" :class="ui.grid({ class: [gridClass, props.ui?.grid] })">
          <div v-for="(column, c) in columns" :key="c" :class="ui.column({ class: COLUMN_SHOWN[c] })">
            <Marquee
              vertical
              :still="animationDisabled"
              :reverse="c % 2 === 1"
              :duration="props.duration * (1 + c * 0.2)"
              :gap="lined ? 0 : 16"
              :copy-class="lined ? undefined : 'px-1.5'"
            >
              <ReuseItem v-for="(item, index) in column" :key="index" :item="item" :index="index" />
            </Marquee>
          </div>
        </div>

        <template v-else>
          <div ref="grid" role="list" :class="ui.grid({ class: [gridClass, props.ui?.grid] })">
            <div v-for="(item, index) in props.items" :key="index" role="listitem" class="contents">
              <ReuseItem :item="item" :index="index" />
            </div>
          </div>
          <FrameMarks v-if="props.marks && lined && props.layout === 'grid'" :target="grid" :version="props.items.length" />
        </template>
      </div>
    </section>
  </MProvider>
</template>
