<script setup lang="ts">
import type { CardGroupProps } from './card'
import { computed, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { toLength } from '../../utils/length'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import MProvider from '../provider/Provider.vue'
import { cardGroupMaterial } from './card.material'
import { cardGroupNormal } from './card.normal'
import { CARD_GROUP } from './context'

const _props = withDefaults(defineProps<CardGroupProps>(), {
  variant: 'outlined',
  minWidth: 240,
  gap: 12,
  as: 'div',
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MCard`s. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MCardGroup')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: cardGroupMaterial, normal: cardGroupNormal })

provide(CARD_GROUP, {
  look: computed(() => ({
    variant: props.variant,
    layout: props.layout,
    titleVariant: props.titleVariant,
    size: props.size,
    color: props.color,
    radius: props.radius,
    elevation: props.elevation,
    bordered: props.bordered,
  })),
  joined: computed(() => !!props.joined),
})

const style = computed(() => {
  const gap = props.joined
    ? '0px'
    : toLength(props.gap)
  const min = toLength(props.minWidth)
  // Wider than a share of the columns that are allowed means that no more of them fit.
  const width = props.columns
    ? `max(${min}, (100% - ${props.columns - 1} * ${gap}) / ${props.columns})`
    : min
  return {
    gap,
    gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${width}), 1fr))`,
  }
})
</script>

<template>
  <component
    :is="props.as"
    :role="props.as === 'ul' || props.as === 'ol' ? 'list' : undefined"
    :class="recipe({ variant: props.variant,
                     joined: !!props.joined,
                     class: [
                       ...(props.joined ? [props.radius && RADIUS_CLASS[props.radius], ...surfaceClass(props, { noLine: 'border-transparent' })] : []),
                       props.class,
                     ] })"
    :style="style"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :disable-animation="props.disableAnimation">
      <slot />
    </MProvider>
  </component>
</template>
