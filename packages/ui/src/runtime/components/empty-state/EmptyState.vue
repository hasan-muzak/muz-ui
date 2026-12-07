<script setup lang="ts">
import type { AvatarContentProps, AvatarSlots } from '../avatar/avatar'
import type { EmptyStateProps } from './empty-state'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MAvatar from '../avatar/Avatar.vue'
import MIcon from '../icon/Icon.vue'
import { emptyStateMaterial } from './empty-state.material'
import { emptyStateNormal } from './empty-state.normal'

const _props = withDefaults(defineProps<EmptyStateProps>(), {
  icon: 'inbox',
  scene: 'icon',
  color: 'neutral',
  size: 'md',
  variant: 'plain',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the whole picture, such as with an illustration of your own. */
  illustration?: () => unknown
  /** Replaces the middle of the picture. The rings and `orbit` stay around it. */
  scene?: () => unknown
  /** Replaces the text of the title. */
  title?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Buttons below the text: what can be done about it. */
  actions?: () => unknown
  /** Below the actions, such as a link to the docs. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MEmptyState')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: emptyStateMaterial, normal: emptyStateNormal })
const ui = computed(() => recipe.value({
  size: props.size,
  variant: props.variant,
  accent: props.color !== 'neutral',
  loading: !!props.loading && !animationDisabled.value,
}))
const part = (name: keyof NonNullable<EmptyStateProps['ui']>) => props.ui?.[name]
// The avatars' parts. Their root is this one's `person`, given as their class.
const personUi = computed(() => ({
  ...forwardUi<AvatarSlots>(props.ui, 'person'),
  root: undefined,
}))

/** The picture's unit in px of 16 to the rem: everything in it grows with the size. */
const SCALE = {
  xs: 0.625,
  sm: 0.75,
  md: 1,
  lg: 1.25,
  xl: 1.5,
} as const
const scale = computed(() => SCALE[props.size ?? 'md'])

/** Rings from the middle out, as diameters. */
const RINGS = [80, 136, 192]

/**
 * Where the boxes of `orbit` are, from the middle, nearest first. The large ones sit close by,
 * the small ones further out and fainter. A wide scene keeps them clear of its sides.
 */
const NEAR = [
  { x: 64, y: -30, s: 28 },
  { x: -60, y: 24, s: 28 },
  { x: -38, y: -58, s: 24 },
  { x: 112, y: 30, s: 20 },
  { x: -110, y: -32, s: 20 },
  { x: 118, y: -40, s: 20 },
  { x: -104, y: 50, s: 20 },
  { x: 26, y: 62, s: 20 },
]
const WIDE = [
  { x: -100, y: -44, s: 28 },
  { x: 104, y: 20, s: 28 },
  { x: 98, y: -58, s: 24 },
  { x: -108, y: 34, s: 24 },
  { x: -136, y: -4, s: 20 },
  { x: 138, y: -16, s: 20 },
  { x: -94, y: 72, s: 20 },
  { x: 94, y: 70, s: 20 },
]
const OPACITY: Record<number, number> = { 28: 1, 24: 0.85, 20: 0.6 }

const satellites = computed(() => {
  const spots = props.scene === 'icon'
    ? NEAR
    : WIDE
  return (props.orbit ?? []).slice(0, spots.length).map((item, index) => {
    const spot = spots[index]!
    return {
      key: index,
      icon: typeof item === 'string'
        ? item
        : undefined,
      person: typeof item === 'string'
        ? undefined
        : item as AvatarContentProps,
      avatarSize: spot.s * scale.value,
      style: {
        '--x': spot.x,
        '--y': spot.y,
        '--s': spot.s,
        '--d': 120 + index * 60,
        'opacity': OPACITY[spot.s],
      },
    }
  })
})

/** Heights of the bars in `chart`, of which the sixth stands out. */
const BARS = [38, 56, 44, 70, 52, 86, 64]

const hasArt = computed(() => props.scene !== 'none')
const titleTag = computed(() => props.level
  ? `h${props.level}`
  : 'p')
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.class] })"
    :aria-busy="props.loading || undefined"
    :data-mz-motion="motionAttr"
  >
    <slot name="illustration">
      <div
        v-if="hasArt || $slots.scene"
        :class="ui.art({ class: part('art') })"
        :style="{ '--mz-empty-u': `${scale * 0.0625}rem` }"
        aria-hidden="true"
      >
        <div :class="ui.rings({ class: part('rings') })">
          <span
            v-for="ring in RINGS"
            :key="ring"
            :class="ui.ring({ class: part('ring') })"
            :style="{ width: `calc(${ring} * var(--mz-empty-u))`, height: `calc(${ring} * var(--mz-empty-u))` }"
          />
          <template v-if="props.loading && !animationDisabled">
            <span :class="ui.wave({ class: part('wave') })" />
            <span :class="ui.wave({ class: part('wave') })" style="animation-delay: 1.6s" />
          </template>
        </div>

        <span
          v-for="item in satellites"
          :key="item.key"
          :class="ui.satellite({ class: part('satellite') })"
          :style="item.style"
        >
          <MAvatar
            v-if="item.person"
            v-bind="item.person"
            :size="item.avatarSize"
            alt=""
            color="auto"
            :disable-animation="animationDisabled"
            :class="ui.person({ class: part('person') })"
            :ui="personUi"
          />
          <span v-else :class="ui.mark({ class: part('mark') })">
            <MIcon :name="item.icon!" />
          </span>
        </span>

        <div :class="ui.scene({ class: part('scene') })">
          <slot name="scene">
            <span v-if="props.scene === 'icon'" :class="ui.tile({ class: part('tile') })">
              <MIcon :name="props.icon" fill />
            </span>

            <div v-else-if="props.scene === 'list'" :class="ui.rows({ class: part('rows') })">
              <div
                v-for="row in 3"
                :key="row"
                :class="ui.row({ class: part('row') })"
                :data-lit="row === 2 || undefined"
              >
                <span :class="ui.rowDot({ class: part('rowDot') })">
                  <MIcon v-if="row === 2" :name="props.icon" fill />
                </span>
                <span :class="ui.rowLines({ class: part('rowLines') })">
                  <span :class="ui.rowLine({ class: part('rowLine') })" />
                  <span :class="ui.rowLine({ class: part('rowLine') })" />
                </span>
              </div>
            </div>

            <div v-else-if="props.scene === 'chart'" :class="ui.chart({ class: part('chart') })">
              <span :class="ui.chartTitle({ class: part('chartTitle') })" />
              <div :class="ui.chartBars({ class: part('chartBars') })">
                <span
                  v-for="(height, index) in BARS"
                  :key="index"
                  :class="ui.bar({ class: part('bar') })"
                  :style="{ '--h': `${height}%` }"
                  :data-lit="index === 5 || undefined"
                />
              </div>
            </div>
          </slot>
        </div>
      </div>
    </slot>

    <div v-if="props.title || props.description || $slots.title || $slots.description" :class="ui.text({ class: part('text') })">
      <component :is="titleTag" v-if="props.title || $slots.title" :class="ui.title({ class: part('title') })">
        <slot name="title">
          {{ props.title }}
        </slot>
      </component>
      <div v-if="props.description || $slots.description" :class="ui.description({ class: part('description') })">
        <slot name="description">
          {{ props.description }}
        </slot>
      </div>
    </div>

    <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
      <slot name="actions" />
    </div>
    <div v-if="$slots.default" :class="ui.footer({ class: part('footer') })">
      <slot />
    </div>
  </div>
</template>
