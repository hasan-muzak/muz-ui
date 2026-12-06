<script setup lang="ts">
import type { CssVars } from '../../utils/tokens'
import type { IconProps } from './icon'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { toLength } from '../../utils/length'
import { tv } from '../../utils/tv'

// `fill: undefined` stops Vue from casting an absent boolean prop to `false`,
// so "not set" can inherit from the provider.
const _props = withDefaults(defineProps<IconProps>(), { fill: undefined, disableAnimation: undefined })

const recipe = tv({
  slots: {
    root: 'icon-symbols inline-block size-[1em] shrink-0 overflow-hidden text-[length:var(--mz-icon-size,1.25em)] transition-[font-variation-settings] motion-200 ease-standard select-none',
  },
})

const props = useDefaults(_props, 'MIcon')
const { icons } = useMuzContext()
const { motionAttr } = useMotionSetting(props)

// Only explicit props become inline values; everything else is inherited from
// the provider or a parent's classes through the --mz-icon-* custom properties.
const style = computed(() => {
  const vars: CssVars & { fontSize?: string } = {}
  if (props.size !== undefined) {
    vars.fontSize = toLength(props.size)
  }
  if (props.fill !== undefined)
    vars['--mz-icon-fill'] = String(Number(props.fill))
  if (props.weight !== undefined)
    vars['--mz-icon-weight'] = String(props.weight)
  if (props.grade !== undefined)
    vars['--mz-icon-grade'] = String(props.grade)
  return Object.keys(vars).length
    ? vars
    : undefined
})
</script>

<template>
  <span
    :class="recipe().root({ class: [props.ui?.root, props.class] })"
    :data-mz-icon="props.variant ?? icons.style"
    :data-mz-motion="motionAttr"
    :style="style"
    :role="props.label ? 'img' : undefined"
    :aria-label="props.label"
    :aria-hidden="props.label ? undefined : 'true'"
    translate="no"
  >{{ props.name }}</span>
</template>
