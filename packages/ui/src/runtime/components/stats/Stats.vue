<script setup lang="ts">
import type { StatItem, StatsProps } from './stats'
import { computed, useSlots, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import FrameMarks from '../../internal/FrameMarks.vue'
import { clampTo, GRID_COLUMNS } from '../../internal/landing'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { statsMaterial } from './stats.material'
import { statsNormal } from './stats.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<StatsProps>(), {
  layout: 'row',
  level: 2,
  marks: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title and description, such as with a section header. */
  header?: () => unknown
  /** Replaces the figure of an item. */
  value?: (props: { item: StatItem, index: number }) => unknown
  /** Replaces a whole cell. */
  item?: (props: { item: StatItem, index: number }) => unknown
}>()

const props = useDefaults(_props, 'MStats')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: statsMaterial, normal: statsNormal })
const slots = useSlots()
const grid = useTemplateRef<HTMLElement>('grid')

const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  centered: props.centered,
  bordered: props.bordered && look.value === 'lined',
}))
const columns = computed(() => props.layout === 'aside'
  ? clampTo(GRID_COLUMNS, props.columns ?? 2, 2)
  : clampTo(GRID_COLUMNS, props.columns ?? Math.min(props.items.length, 4)))
const hasHeader = computed(() => !!(slots.header || props.title || props.description))
const lined = computed(() => look.value === 'lined' || look.value === 'contrast')
</script>

<template>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
      :data-look="look"
    >
      <div :class="ui.layout()">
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
          <dl ref="grid" :class="ui.grid({ class: [columns, props.ui?.grid] })">
            <div v-for="(item, index) in props.items" :key="index" :class="ui.item({ class: props.ui?.item })">
              <slot name="item" :item="item" :index="index">
                <dt :class="ui.label({ class: props.ui?.label })">
                  {{ item.label }}
                </dt>
                <dd v-if="item.icon" aria-hidden="true" :class="ui.icon({ class: ['order-first', props.ui?.icon] })">
                  <MIcon :name="item.icon" />
                </dd>
                <dd :class="ui.value({ class: props.ui?.value })">
                  <slot name="value" :item="item" :index="index">
                    {{ item.value }}<span v-if="item.unit" :class="ui.unit({ class: props.ui?.unit })">{{ item.unit }}</span>
                  </slot>
                </dd>
                <dd v-if="item.description" :class="ui.note({ class: props.ui?.note })">
                  {{ item.description }}
                </dd>
              </slot>
            </div>
          </dl>
          <FrameMarks v-if="props.marks && lined" :target="grid" :version="props.items.length" />
        </div>
      </div>
    </section>
  </MProvider>
</template>
