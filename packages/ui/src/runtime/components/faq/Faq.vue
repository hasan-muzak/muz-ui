<script setup lang="ts">
import type { AccordionHeadingLevel, AccordionProps } from '../accordion/accordion'
import type { FaqItem, FaqProps } from './faq'
import { computed, h } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLandingLook, useLandingTone } from '../../utils/landing'
import MAccordion from '../accordion/Accordion.vue'
import { faqStructuredData } from './faq'
import { faqMaterial } from './faq.material'
import { faqNormal } from './faq.normal'

const _props = withDefaults(defineProps<FaqProps>(), {
  items: () => [],
  layout: 'side',
  headingLevel: 2,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title. */
  title?: () => unknown
  /** Below the description, such as a button to contact support. */
  aside?: () => unknown
  /** Replaces the text of an answer, for markup. */
  answer?: (props: { item: FaqItem, index: number }) => unknown
}>()

const props = useDefaults(_props, 'MFaq')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)

const recipe = useThemeRecipe({ material: faqMaterial, normal: faqNormal })
const ui = computed(() => recipe.value({ look: look.value, layout: props.layout }))

/** Each look is an accordion of its own kind. */
const ACCORDION: Record<string, Partial<AccordionProps>> = {
  lined: { variant: 'text', size: 'lg' },
  plain: {
    variant: 'text',
    size: 'lg',
    indicator: 'add',
    indicatorOpen: 'remove',
  },
  cards: {
    variant: 'elevated',
    size: 'lg',
    separated: true,
    radius: 'lg',
  },
  contrast: { variant: 'text', size: 'lg' },
  soft: {
    variant: 'tonal',
    size: 'lg',
    separated: true,
    radius: 'xl',
    indicator: 'add',
    indicatorOpen: 'remove',
  },
}

const columns = computed(() => {
  const items = props.items.map((item, index) => ({ ...item, value: item.value ?? String(index), index }))
  if (props.layout !== 'columns')
    return [items]
  const half = Math.ceil(items.length / 2)
  return [
    items.slice(0, half),
    items.slice(half),
  ]
})
const heading = computed(() => `h${props.headingLevel}`)
const questionLevel = computed(() => (props.headingLevel + 1) as AccordionHeadingLevel)

/** A `<script>` cannot be written in a template. */
function StructuredData() {
  return h('script', {
    type: 'application/ld+json',
    innerHTML: faqStructuredData(props.items),
  })
}
</script>

<template>
  <section :class="ui.root({ class: [props.ui?.root, props.class] })" :data-look="look" :data-layout="props.layout" :data-mz-motion="motionAttr">
    <div :class="ui.frame({ class: props.ui?.frame })">
      <div v-if="props.title || props.description || $slots.title || $slots.aside" :class="ui.header({ class: props.ui?.header })">
        <component :is="heading" v-if="props.title || $slots.title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </component>
        <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
          {{ props.description }}
        </p>
        <div v-if="$slots.aside" :class="ui.aside({ class: props.ui?.aside })">
          <slot name="aside" />
        </div>
      </div>
      <div :class="ui.body({ class: props.ui?.body })">
        <MAccordion
          v-for="(column, index) in columns"
          :key="index"
          :items="column"
          :multiple="props.multiple"
          :color="tone"
          :heading-level="questionLevel"
          :disable-animation="props.disableAnimation"
          v-bind="ACCORDION[look]"
          :class="ui.accordion({ class: props.ui?.accordion })"
        >
          <template #title="{ item }">
            {{ item.question }}
          </template>
          <template #content="{ item }">
            <slot name="answer" :item="item as FaqItem" :index="(item as FaqItem & { index: number }).index">
              {{ item.answer }}
            </slot>
          </template>
        </MAccordion>
      </div>
    </div>
    <StructuredData v-if="props.structuredData" />
  </section>
</template>
