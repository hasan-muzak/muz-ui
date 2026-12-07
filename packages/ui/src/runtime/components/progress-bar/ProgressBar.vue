<script setup lang="ts">
import type { ProgressBarProps } from './progress-bar'
import { computed, useAttrs, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useProgress } from '../../internal/useProgress'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { progressBarMaterial } from './progress-bar.material'
import { progressBarNormal } from './progress-bar.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProgressBarProps>(), {
  max: 100,
  color: 'primary',
  size: 'sm',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the text of the value. Receives the `text`, and the `fraction` from 0 to 1. */
  value?: (props: { text: string | undefined, fraction: number | undefined }) => unknown
}>()

const props = useDefaults(_props, 'MProgressBar')
const attrs = useAttrs()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const id = useId()
const { fraction, text, aria, toFraction } = useProgress(props)
const recipe = useThemeRecipe({ material: progressBarMaterial, normal: progressBarNormal })
const isUnknown = computed(() => fraction.value === undefined)
const ui = computed(() => recipe.value({
  size: props.size,
  unknown: isUnknown.value,
  still: isUnknown.value && animationDisabled.value,
}))
const bar = computed(() => ui.value.bar({ class: props.ui?.bar }))
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.root, props.class] })"
    :style="attrs.style as string"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.label || props.label || $slots.value || (props.showValue && text)" :class="ui.header({ class: props.ui?.header })">
      <span v-if="$slots.label || props.label" :id="`${id}-label`" :class="ui.label({ class: props.ui?.label })"><slot name="label">{{ props.label }}</slot></span>
      <span v-if="$slots.value || (props.showValue && text)" aria-hidden="true" :class="ui.value({ class: props.ui?.value })"><slot name="value" :text="text" :fraction="fraction">{{ text }}</slot></span>
    </div>
    <div
      :aria-labelledby="$slots.label || props.label ? `${id}-label` : undefined"
      v-bind="{ ...aria, ...attrs, style: undefined }"
      :class="ui.track({ class: [props.radius && RADIUS_CLASS[props.radius], props.ui?.track] })"
      :style="isUnknown ? undefined : { '--mz-progress': fraction }"
    >
      <template v-if="!isUnknown">
        <div v-if="props.buffer !== undefined" :class="ui.buffer({ class: props.ui?.buffer })" :style="{ '--mz-buffer': toFraction(props.buffer) }" />
        <div :class="ui.mover({ class: props.ui?.mover })">
          <div :class="bar" />
          <div :class="ui.rest({ class: props.ui?.rest })" />
        </div>
        <div v-if="fraction! < 1" :class="ui.stop({ class: props.ui?.stop })" />
      </template>
      <div v-else-if="animationDisabled" :class="bar" />
      <template v-else>
        <div :class="ui.bar({ class: [ui.longBar(), props.ui?.bar, props.ui?.longBar] })" />
        <div :class="ui.bar({ class: [ui.shortBar(), props.ui?.bar, props.ui?.shortBar] })" />
      </template>
    </div>
  </div>
</template>
