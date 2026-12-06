<script setup lang="ts">
import type { ComponentDefaults } from '../../config'
import type { LandingLook } from '../../utils/landing'
import type { LandingFrameContext, LandingFrameProps } from './landing-frame'
import { computed, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { LANDING_LOOK, provideLandingTone, useLandingLook, useLandingTone } from '../../utils/landing'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import MProvider from '../provider/Provider.vue'
import { LANDING_FRAME, lookHasLines } from './landing-frame'
import { landingFrameMaterial } from './landing-frame.material'
import { landingFrameNormal } from './landing-frame.normal'

const _props = withDefaults(defineProps<LandingFrameProps>(), {
  as: 'div',
  rails: undefined,
  edge: 'none',
  disableAnimation: undefined,
})
defineSlots<{
  /** The page: a header, sections, a footer. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MLandingFrame')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: landingFrameMaterial, normal: landingFrameNormal })

const look = useLandingLook(() => props.look)
provide(LANDING_LOOK, look)
const rails = computed(() => props.rails ?? lookHasLines(look.value))
const context: LandingFrameContext = {
  mark: computed(() => props.mark),
  lines: computed(() => props.lines),
  rails: computed(() => props.rails),
  guides: computed(() => props.guides),
}
provide(LANDING_FRAME, context)
const tone = useLandingTone(() => props.color, look)
provideLandingTone(() => props.color)

const ui = computed(() => recipe.value({ look: look.value, rails: rails.value, edge: props.edge }))
const style = computed(() => {
  const vars: Record<string, string> = {}
  const width = toLength(props.width)
  const gutter = toLength(props.gutter)
  if (width)
    vars['--mz-page-width'] = width
  if (gutter)
    vars['--mz-page-gutter'] = gutter
  return vars
})

/** The corners of buttons follow the look: small on lines, square in contrast, round in soft. */
const BUTTON_RADIUS: Record<LandingLook, 'sm' | 'none' | 'lg' | 'full' | undefined> = {
  lined: 'sm',
  plain: undefined,
  cards: 'lg',
  contrast: 'none',
  soft: 'full',
}
const defaults = computed<ComponentDefaults>(() => {
  const radius = BUTTON_RADIUS[look.value]
  return radius
    ? {
        MButton: { radius },
      }
    : {}
})
</script>

<template>
  <component
    :is="props.as"
    :class="ui.root({ class: [TONE_CLASS[tone], props.ui?.root, props.class] })"
    :style="style"
    :data-look="look"
    :data-mz-motion="motionAttr"
  >
    <div aria-hidden="true" :class="ui.rails({ class: props.ui?.rails })" />
    <MProvider local :defaults="defaults">
      <slot />
    </MProvider>
  </component>
</template>
