<script setup lang="ts">
import type { LandingSectionProps } from './landing-section'
import { computed, inject, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { LANDING_BAND, LANDING_LOOK, provideLandingTone, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import { LANDING_FRAME, lookHasLines, lookMark } from '../landing-frame/landing-frame'
import MProvider from '../provider/Provider.vue'
import { landingSectionMaterial } from './landing-section.material'
import { landingSectionNormal } from './landing-section.normal'

// Attributes go to the section, not to the provider around it.
defineOptions({ inheritAttrs: false })
const _props = withDefaults(defineProps<LandingSectionProps>(), {
  as: 'section',
  pad: 'md',
  background: 'none',
  backgroundSpan: 'page',
  rails: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** The content. With `columns`, each child is a cell. */
  default?: () => unknown
  /** Fills the band behind the content, over the pattern: a picture, a gradient, a canvas or a shader. */
  background?: () => unknown
}>()

const props = useDefaults(_props, 'MLandingSection')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: landingSectionMaterial, normal: landingSectionNormal })

const look = useLandingLook(() => props.look)
provide(LANDING_LOOK, look)
const frame = inject(LANDING_FRAME, undefined)
const tone = useLandingTone(() => props.color, look)
provideLandingTone(() => props.color)

/** The band's own scheme: `scheme`, else dark for a `band` in `contrast`, as the hero is. */
const scheme = computed(() => props.scheme ?? (props.band && look.value === 'contrast'
  ? 'dark'
  : undefined))
provide(LANDING_BAND, computed(() => !!scheme.value))

const lined = computed(() => !props.bare && lookHasLines(look.value))
const divider = computed(() => props.bare
  ? 'none'
  : props.divider ?? (lined.value ? 'top' : 'none'))
const top = computed(() => divider.value === 'top' || divider.value === 'both')
const bottom = computed(() => divider.value === 'bottom' || divider.value === 'both')
const rails = computed(() => !props.bare && (props.rails ?? frame?.rails.value ?? lined.value))
const span = computed(() => props.lines ?? frame?.lines.value ?? 'full')
const mark = computed(() => props.bare
  ? 'none'
  : props.mark ?? frame?.mark.value ?? lookMark(look.value))
const guides = computed(() => props.bare
  ? 0
  : Math.max(0, Math.floor(props.guides ?? frame?.guides.value ?? 0)))
const hasLines = computed(() => top.value || bottom.value || rails.value || guides.value > 1)
const hasBackground = computed(() => props.background !== 'none' || !!slots.background)

const ui = computed(() => recipe.value({
  look: look.value,
  pad: props.pad,
  background: props.background,
  backgroundSpan: props.backgroundSpan,
  columns: props.columns,
  lined: lined.value,
  rails: rails.value,
  panel: !!props.panel && look.value === 'cards' && !props.columns && !props.bare && !props.bleed,
  flush: props.flush,
  mark: mark.value,
  bleed: props.bleed,
  band: !!scheme.value,
}))
const part = (name: keyof NonNullable<LandingSectionProps['ui']>) => props.ui?.[name]

/**
 * Where the i-th guide is: where the i-th gap of a grid of as many columns is, so a guide
 * and the line between two cells are one line.
 */
function guideLeft(i: number): string {
  const n = guides.value
  return `calc(${i} * (100% - ${n - 1}px) / ${n} + ${i - 1}px)`
}
const guideIndexes = computed(() => Array.from({
  length: Math.max(0, guides.value - 1),
}, (_, i) => i + 1))
</script>

<template>
  <MProvider local :scheme="scheme">
    <component
      :is="props.as"
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], part('root'), props.class] })"
      :data-look="look"
      :data-mz-motion="motionAttr"
    >
      <div v-if="hasBackground" aria-hidden="true" :class="ui.background({ class: part('background') })">
        <slot name="background" />
      </div>
      <!-- Behind the content, which may cover them; their marks are in front with the rest. -->
      <div v-if="guideIndexes.length" aria-hidden="true" :class="ui.guides({ class: part('guides') })">
        <span v-for="i in guideIndexes" :key="`g${i}`" :class="ui.guide({ class: part('guide') })" :style="{ left: guideLeft(i) }" />
      </div>
      <div :class="ui.body({ class: part('body') })">
        <div v-if="props.columns" :class="ui.grid({ class: part('grid') })">
          <slot />
        </div>
        <slot v-else />
      </div>
      <div v-if="hasLines" aria-hidden="true" :class="ui.lines({ class: part('lines') })">
        <span v-if="top && span === 'full'" :class="ui.line({ class: ['top-0', part('line')] })" />
        <span v-if="bottom && span === 'full'" :class="ui.line({ class: ['bottom-0', part('line')] })" />
        <span :class="ui.rails({ class: part('rails') })">
          <span v-if="top && span === 'page'" :class="ui.line({ class: ['top-0', part('line')] })" />
          <span v-if="bottom && span === 'page'" :class="ui.line({ class: ['bottom-0', part('line')] })" />
          <template v-if="mark !== 'none'">
            <template v-if="top">
              <template v-if="rails">
                <span :class="ui.mark({ class: ['top-0 -left-px', part('mark')] })" />
                <span :class="ui.mark({ class: ['top-0 -right-px', part('mark')] })" />
              </template>
              <span v-for="i in guideIndexes" :key="`t${i}`" :class="ui.mark({ class: ['top-0 hidden @5xl/section:block', part('mark')] })" :style="{ left: guideLeft(i) }" />
            </template>
            <template v-if="bottom">
              <template v-if="rails">
                <span :class="ui.mark({ class: ['bottom-0 -left-px', part('mark')] })" />
                <span :class="ui.mark({ class: ['bottom-0 -right-px', part('mark')] })" />
              </template>
              <span v-for="i in guideIndexes" :key="`b${i}`" :class="ui.mark({ class: ['bottom-0 hidden @5xl/section:block', part('mark')] })" :style="{ left: guideLeft(i) }" />
            </template>
          </template>
        </span>
      </div>
    </component>
  </MProvider>
</template>
