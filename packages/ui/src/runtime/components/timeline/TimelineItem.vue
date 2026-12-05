<script setup lang="ts">
import type { TimelineItemProps } from './timeline'
import { computed, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { partAvatarProps } from '../avatar/avatar'
import MAvatar from '../avatar/Avatar.vue'
import MIcon from '../icon/Icon.vue'
import { TIMELINE } from './context'
import { timelineItemMaterial } from './timeline.material'
import { timelineItemNormal } from './timeline.normal'

const _props = withDefaults(defineProps<TimelineItemProps>(), {
  bordered: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Below the text: whatever belongs to the event. */
  default?: () => unknown
  /** Replaces what is in the circle. */
  dot?: () => unknown
  /** Replaces the title. */
  title?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Replaces the time, wherever it is. */
  time?: () => unknown
}>()

const props = useDefaults(_props, 'MTimelineItem')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: timelineItemMaterial, normal: timelineItemNormal })
const timeline = inject(TIMELINE, undefined)
const look = computed(() => timeline?.look.value ?? {})

const color = computed(() => props.color ?? look.value.color ?? 'neutral')
const lineColor = computed(() => props.lineColor ?? look.value.lineColor ?? 'neutral')
const isDashed = computed(() => (props.line ?? look.value.line) === 'dashed')
const isCard = computed(() => !props.heading && (props.variant ?? look.value.variant) === 'card')
const radius = computed(() => {
  const value = props.radius ?? look.value.radius
  return value && RADIUS_CLASS[value]
})
const surface = computed(() => isCard.value && surfaceClass({
  elevation: props.elevation ?? look.value.elevation,
  bordered: props.bordered ?? look.value.bordered,
}, { noLine: 'border-transparent' }))

const kind = computed(() => props.heading
  ? 'none'
  : slots.dot || props.loading || (props.icon && !props.avatar)
    ? 'full'
    : props.avatar
      ? 'picture'
      : 'empty')
const timePlacement = computed(() => slots.time || props.time
  ? props.timePlacement ?? look.value.timePlacement ?? 'end'
  : undefined)

/** A vertical one that does not alternate has room on one side only. */
const side = computed(() => {
  const { side: whole, orientation } = look.value
  if (!props.side || (orientation === 'vertical' && (whole === 'start' || whole === 'end')))
    return whole
  return orientation === 'vertical'
    ? `both-${props.side}` as const
    : props.side
})

const ui = computed(() => recipe.value({
  orientation: look.value.orientation,
  align: look.value.align,
  side: side.value,
  variant: isCard.value
    ? 'card'
    : 'plain',
  size: look.value.size,
  kind: kind.value,
  dotVariant: props.dotVariant ?? look.value.dotVariant,
  dashed: isDashed.value,
  opposed: timePlacement.value === 'opposite',
  extendStart: look.value.extend === 'start' || look.value.extend === 'both',
  extendEnd: look.value.extend === 'end' || look.value.extend === 'both',
}))
</script>

<template>
  <li
    :class="ui.root({ class: [TONE_CLASS[color], props.ui?.root, props.class] })"
    :data-mz-dot="kind === 'picture' ? 'full' : kind"
    :data-mz-heading="props.heading ? '' : undefined"
    :data-mz-line="lineColor === 'neutral' ? undefined : lineColor"
    :data-mz-dashed="isDashed ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <span :class="ui.rail()">
      <span aria-hidden="true" :class="ui.before()"><span :class="ui.beforeLine()" /></span>
      <span v-if="kind !== 'none'" :class="ui.dot({ class: [!isCard && radius, props.ui?.dot] })">
        <Spinner v-if="props.loading" :still="animationDisabled" />
        <slot v-else name="dot">
          <MAvatar v-if="props.avatar" v-bind="partAvatarProps(props.avatar, undefined)" color="auto" class="[--mz-avatar:var(--mz-dot-full)]" />
          <MIcon v-else-if="props.icon" :name="props.icon" />
          <span v-else aria-hidden="true" :class="ui.core()" />
        </slot>
      </span>
      <span aria-hidden="true" :class="[ui.after(), TONE_CLASS[lineColor]]">
        <span :class="ui.line({ class: [lineColor !== 'neutral' && 'border-tone', props.ui?.line] })" />
      </span>
    </span>

    <div v-if="timePlacement === 'opposite'" :class="ui.opposite()">
      <component :is="props.datetime ? 'time' : 'span'" :datetime="props.datetime" :class="ui.time({ class: props.ui?.time })">
        <slot name="time">
          {{ props.time }}
        </slot>
      </component>
    </div>

    <div :class="ui.body()">
      <div :class="ui.content({ class: [surface, isCard && radius, props.ui?.content] })">
        <div v-if="timePlacement === 'top'">
          <component :is="props.datetime ? 'time' : 'span'" :datetime="props.datetime" :class="ui.time({ class: props.ui?.time })">
            <slot name="time">
              {{ props.time }}
            </slot>
          </component>
        </div>
        <div v-if="$slots.title || props.title || timePlacement === 'end'" :class="ui.head()">
          <div :class="ui.title({ class: props.ui?.title })">
            <slot name="title">
              {{ props.title }}
            </slot>
          </div>
          <component :is="props.datetime ? 'time' : 'span'" v-if="timePlacement === 'end'" :datetime="props.datetime" :class="ui.time({ class: ['shrink-0', props.ui?.time] })">
            <slot name="time">
              {{ props.time }}
            </slot>
          </component>
        </div>
        <div v-if="$slots.description || props.description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
        <div v-if="timePlacement === 'bottom'">
          <component :is="props.datetime ? 'time' : 'span'" :datetime="props.datetime" :class="ui.time({ class: props.ui?.time })">
            <slot name="time">
              {{ props.time }}
            </slot>
          </component>
        </div>
        <div v-if="$slots.default" class="mt-2">
          <slot />
        </div>
      </div>
    </div>
  </li>
</template>
