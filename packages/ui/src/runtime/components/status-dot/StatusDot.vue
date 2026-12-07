<script setup lang="ts">
import type { StatusDotProps } from './status-dot'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { TONE_CLASS } from '../../utils/tone'
import { STATUS_COLOR, STATUS_TEXT } from './status-dot'
import { statusDotMaterial } from './status-dot.material'
import { statusDotNormal } from './status-dot.normal'

const _props = withDefaults(defineProps<StatusDotProps>(), {
  status: 'operational',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces `label`, for markup. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MStatusDot')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: statusDotMaterial, normal: statusDotNormal })
const ui = computed(() => recipe.value({ size: props.size }))
const status = computed(() => props.status ?? 'operational')
const tone = computed(() => TONE_CLASS[props.color ?? STATUS_COLOR[status.value] ?? 'neutral'])
</script>

<template>
  <span
    :class="ui.root({ class: [tone, props.ui?.root, props.class] })"
    :data-status="status"
    :data-pulse="props.pulse ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <span aria-hidden="true" :class="ui.indicator({ class: props.ui?.indicator })">
      <span v-if="props.pulse && !animationDisabled" :class="ui.pulse({ class: props.ui?.pulse })" />
      <span :class="ui.dot({ class: props.ui?.dot })" />
    </span>
    <span v-if="$slots.default || props.label" :class="ui.label({ class: props.ui?.label })"><slot>{{ props.label }}</slot></span>
    <span v-else class="sr-only">{{ STATUS_TEXT[status] }}</span>
  </span>
</template>
