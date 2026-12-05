<script setup lang="ts">
import type { Breakpoint, CardGroupProps } from './card'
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
  minWidth: 240,
  gap: 12,
  as: 'div',
  bordered: undefined,
  surface: undefined,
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
    // Only when it is given, so a card can have its own default, such as a metric.
    variant: props.variant,
    layout: props.layout,
    titleVariant: props.titleVariant,
    size: props.size,
    color: props.color,
    radius: props.radius,
    elevation: props.elevation,
    bordered: props.bordered,
    surface: props.surface,
  })),
  joined: computed(() => !!props.joined),
})

const BREAKPOINTS: Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl']
/**
 * In CSS, not with `useBreakpoints`: the server does not know the screen, and the first
 * render would have another number of columns than the one after it.
 */
const BY_SCREEN = [
  'grid-cols-[repeat(var(--mz-columns),minmax(0,1fr))] [--mz-columns:var(--mz-columns-base)]',
  'sm:[--mz-columns:var(--mz-columns-sm)] md:[--mz-columns:var(--mz-columns-md)] lg:[--mz-columns:var(--mz-columns-lg)]',
  'xl:[--mz-columns:var(--mz-columns-xl)] 2xl:[--mz-columns:var(--mz-columns-2xl)]',
]

const style = computed(() => {
  const gap = props.joined
    ? '0px'
    : toLength(props.gap)
  // Each width says how many, and one that is not given has as many as the one below it.
  if (typeof props.columns === 'object') {
    let count = 1
    const columns = props.columns
    return Object.fromEntries([
      ['gap', gap],
      ...BREAKPOINTS.map((name) => {
        count = Math.max(1, Math.round(columns[name] ?? count))
        return [
          `--mz-columns-${name}`,
          String(count),
        ]
      }),
    ])
  }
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
    :class="recipe({ variant: props.variant ?? 'outlined',
                     joined: !!props.joined,
                     surface: !!props.surface,
                     class: [
                       typeof props.columns === 'object' && BY_SCREEN,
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
