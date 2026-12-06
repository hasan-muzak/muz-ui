<script setup lang="ts">
import type { LogoCloudItem, LogoCloudProps } from './logo-cloud'
import { computed, useSlots, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import FrameMarks from '../../internal/FrameMarks.vue'
import { clampTo, externalAttrs, GRID_COLUMNS } from '../../internal/landing'
import LandingLogo from '../../internal/LandingLogo'
import Marquee from '../../internal/Marquee.vue'
import { useLinkResolver } from '../../internal/useLink'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { logoCloudMaterial } from './logo-cloud.material'
import { logoCloudNormal } from './logo-cloud.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<LogoCloudProps>(), {
  layout: 'row',
  level: 2,
  rows: 1,
  duration: 40,
  fade: true,
  monochrome: true,
  logoHeight: 28,
  marks: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title and description, such as with a section header. */
  header?: () => unknown
  /** Replaces the label. */
  label?: () => unknown
  /** Replaces what is in a cell. */
  item?: (props: { item: LogoCloudItem, index: number }) => unknown
  /** One more cell after the logos (not in the marquee): "Your logo here". */
  after?: () => unknown
}>()

const props = useDefaults(_props, 'MLogoCloud')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: logoCloudMaterial, normal: logoCloudNormal })
const slots = useSlots()
const resolveLink = useLinkResolver()
const grid = useTemplateRef<HTMLElement>('grid')

const lined = computed(() => look.value === 'lined' || look.value === 'contrast')
const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  marquee: props.marquee,
  monochrome: props.monochrome,
  bordered: props.bordered && lined.value,
}))
const columns = computed(() => props.layout === 'row' || props.marquee
  ? ''
  : clampTo(GRID_COLUMNS, props.columns ?? (props.layout === 'list'
      ? 3
      : 5)))
const hasHeader = computed(() => !!(slots.header || props.title || props.description))
/** The logos dealt among the rows of the marquee, one at a time. */
const rows = computed(() => {
  const count = Math.max(1, Math.min(Math.round(props.rows), props.items.length || 1))
  const out: LogoCloudItem[][] = Array.from({ length: count }, () => [])
  props.items.forEach((item, i) => out[i % count]!.push(item))
  return out
})
const gap = computed(() => props.gap ?? (lined.value
  ? 0
  : look.value === 'plain'
    ? 56
    : 12))
const style = computed(() => ({
  '--mz-logo-h': toLength(props.logoHeight),
}))

function hasArt(item: LogoCloudItem): boolean {
  return !!(item.logo || item.src)
}
function link(item: LogoCloudItem) {
  return item.link && resolveLink(item.link.to, item.link.href)
}
</script>

<template>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :style="style"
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
      <div :class="ui.bar()">
        <p v-if="props.label || $slots.label" :class="ui.label({ class: props.ui?.label })">
          <slot name="label">
            {{ props.label }}
          </slot>
        </p>
        <div :class="ui.frame()">
          <div v-if="props.marquee" role="list" :class="ui.rows()">
            <Marquee
              v-for="(row, r) in rows"
              :key="r"
              :still="animationDisabled"
              :reverse="r % 2 === 1"
              :duration="props.duration * (1 + r * 0.15)"
              :gap="gap"
              :fade="props.fade"
            >
              <div v-for="(item, index) in row" :key="index" role="listitem" :class="ui.item({ class: props.ui?.item })">
                <slot name="item" :item="item" :index="index">
                  <span :class="ui.logo({ class: props.ui?.logo })" :style="item.height ? { '--mz-logo-h': toLength(item.height) } : undefined">
                    <LandingLogo v-if="hasArt(item)" :logo="item.logo" :src="item.src" />
                    <span v-else :class="ui.name({ class: props.ui?.name })">{{ item.name }}</span>
                  </span>
                  <span v-if="hasArt(item)" class="sr-only">{{ item.name }}</span>
                  <component
                    :is="link(item)!.is"
                    v-if="link(item)"
                    v-bind="{ ...link(item)!.attrs, ...externalAttrs(item.link!) }"
                    :aria-label="item.name"
                    :class="ui.link()"
                  />
                </slot>
              </div>
            </Marquee>
          </div>
          <template v-else>
            <ul ref="grid" role="list" :class="ui.grid({ class: [columns, props.ui?.grid] })">
              <li v-for="(item, index) in props.items" :key="index" :class="ui.item({ class: props.ui?.item })">
                <slot name="item" :item="item" :index="index">
                  <span :class="ui.logo({ class: props.ui?.logo })" :style="item.height ? { '--mz-logo-h': toLength(item.height) } : undefined">
                    <LandingLogo v-if="hasArt(item)" :logo="item.logo" :src="item.src" />
                    <span v-else-if="props.layout !== 'list'" :class="ui.name({ class: props.ui?.name })">{{ item.name }}</span>
                  </span>
                  <template v-if="props.layout === 'list'">
                    <span :class="ui.name({ class: props.ui?.name })">{{ item.name }}</span>
                    <span v-if="item.description" :class="ui.note({ class: props.ui?.note })">{{ item.description }}</span>
                  </template>
                  <span v-else-if="hasArt(item)" class="sr-only">{{ item.name }}</span>
                  <template v-if="link(item)">
                    <component
                      :is="link(item)!.is"
                      v-bind="{ ...link(item)!.attrs, ...externalAttrs(item.link!) }"
                      :aria-label="item.link!.label ? `${item.name}: ${item.link!.label}` : item.name"
                      :class="ui.link()"
                    />
                    <MIcon name="north_east" :class="ui.arrow()" />
                  </template>
                </slot>
              </li>
              <li v-if="$slots.after" :class="ui.item({ class: props.ui?.item })">
                <slot name="after" />
              </li>
            </ul>
            <FrameMarks v-if="props.marks && lined" :target="grid" :version="props.items.length" />
          </template>
        </div>
      </div>
    </section>
  </MProvider>
</template>
