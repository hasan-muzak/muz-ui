<script setup lang="ts">
import type { SectionHeaderProps } from './section-header'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { highlightParts, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import { sectionHeaderMaterial } from './section-header.material'
import { sectionHeaderNormal } from './section-header.normal'

const _props = withDefaults(defineProps<SectionHeaderProps>(), {
  align: 'start',
  layout: 'stack',
  size: 'md',
  level: 2,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Replaces the eyebrow, such as a badge or an icon and a word. */
  eyebrow?: () => unknown
  /** Replaces the text of the title, so part of it can be coloured. The heading stays. */
  title?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Buttons or links below the description. */
  actions?: () => unknown
  /** Below the rest, such as tabs or a note. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MSectionHeader')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: sectionHeaderMaterial, normal: sectionHeaderNormal })
const look = useLandingLook(() => props.look)
const tone = useLandingTone(() => props.color, look)
const ui = computed(() => recipe.value({
  look: look.value,
  size: props.size,
  align: props.align,
  layout: props.layout,
}))
const part = (name: keyof NonNullable<SectionHeaderProps['ui']>) => props.ui?.[name]
const heading = computed(() => `h${props.level}`)
const titleParts = computed(() => highlightParts(props.title, props.highlight))
const hasBody = computed(() => !!(props.description || slots.description || slots.actions))
</script>

<template>
  <header
    :class="ui.root({ class: [TONE_CLASS[tone], part('root'), props.class] })"
    :data-look="look"
    :data-mz-motion="motionAttr"
  >
    <div :class="ui.inner({ class: part('inner') })">
      <div :class="ui.lead({ class: part('lead') })">
        <div v-if="$slots.eyebrow || props.eyebrow" :class="ui.eyebrow({ class: part('eyebrow') })">
          <slot name="eyebrow">
            {{ props.eyebrow }}
          </slot>
        </div>
        <component :is="heading" v-if="$slots.title || props.title" :class="ui.title({ class: part('title') })">
          <slot name="title">
            <template v-if="titleParts">
              {{ titleParts[0] }}<span :class="ui.highlight({ class: part('highlight') })">{{ titleParts[1] }}</span>{{ titleParts[2] }}
            </template>
            <template v-else>
              {{ props.title }}
            </template>
          </slot>
        </component>
      </div>
      <div v-if="hasBody" :class="ui.body({ class: part('body') })">
        <div v-if="$slots.description || props.description" :class="ui.description({ class: part('description') })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
        <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
          <slot name="actions" />
        </div>
      </div>
      <div v-if="$slots.default" :class="ui.bottom({ class: part('bottom') })">
        <slot />
      </div>
    </div>
  </header>
</template>
