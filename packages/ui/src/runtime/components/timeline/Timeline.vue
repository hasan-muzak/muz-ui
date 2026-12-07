<script setup lang="ts">
import type { CssVars } from '../../utils/tokens'
import type { TimelineItemData, TimelineItemSlots, TimelineProps } from './timeline'
import { computed, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import MProvider from '../provider/Provider.vue'
import { TIMELINE } from './context'
import { timelineMaterial } from './timeline.material'
import { timelineNormal } from './timeline.normal'
import MTimelineItem from './TimelineItem.vue'

const _props = withDefaults(defineProps<TimelineProps>(), {
  variant: 'plain',
  dotVariant: 'tonal',
  color: 'neutral',
  line: 'solid',
  lineColor: 'neutral',
  orientation: 'vertical',
  side: 'end',
  align: 'start',
  size: 'md',
  lineInset: 4,
  bordered: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** `MTimelineItem`s. Replaces `items`. */
  default?: () => unknown
  /** With `items`: what is in each circle. */
  dot?: (props: { item: TimelineItemData, index: number }) => unknown
  /** With `items`: replaces each title. */
  title?: (props: { item: TimelineItemData, index: number }) => unknown
  /** With `items`: replaces each time. */
  time?: (props: { item: TimelineItemData, index: number }) => unknown
  /** With `items`: below the text of each event. */
  content?: (props: { item: TimelineItemData, index: number }) => unknown
}>()

const props = useDefaults(_props, 'MTimeline')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: timelineMaterial, normal: timelineNormal })
const alternates = computed(() => props.side === 'alternate' || props.side === 'alternate-reverse')
const ui = computed(() => recipe.value({
  orientation: props.orientation,
  side: alternates.value
    ? 'both'
    : props.side as 'start' | 'end',
  size: props.size,
}))

provide(TIMELINE, {
  look: computed(() => ({
    variant: props.variant,
    dotVariant: props.dotVariant,
    color: props.color,
    line: props.line,
    lineColor: props.lineColor,
    timePlacement: props.timePlacement ?? (alternates.value || props.orientation === 'horizontal'
      ? 'opposite'
      : 'end'),
    radius: props.radius,
    elevation: props.elevation,
    bordered: props.bordered,
    orientation: props.orientation,
    side: props.side,
    align: props.align,
    size: props.size,
    extend: props.extend,
  })),
  ui: computed(() => forwardUi<TimelineItemSlots>(props.ui, 'item')),
})

const style = computed(() => {
  const size = toLength(props.dotSize)
  const vars: CssVars = { '--mz-line-inset': toLength(props.lineInset) ?? '0px' }
  if (size) {
    vars['--mz-dot'] = size
    vars['--mz-dot-full'] = size
  }
  if (props.gap !== undefined)
    vars['--mz-timeline-gap'] = toLength(props.gap)!
  return vars
})
/** A slot that is handed on is there, even when it is empty. */
const given = computed(() => (['dot', 'title', 'time'] as const).filter(name => slots[name]))
</script>

<template>
  <div
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="style"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :disable-animation="props.disableAnimation">
      <!-- `role`: Safari drops that of a list without bullets. -->
      <ol role="list" :class="ui.list({ class: props.ui?.list })">
        <slot>
          <MTimelineItem v-for="(item, index) in props.items" :key="index" v-bind="item" :ui="item.ui">
            <template v-for="name in given" :key="name" #[name]>
              <slot :name="name" :item="item" :index="index" />
            </template>
            <template v-if="$slots.content" #default>
              <slot name="content" :item="item" :index="index" />
            </template>
          </MTimelineItem>
        </slot>
      </ol>
    </MProvider>
  </div>
</template>
