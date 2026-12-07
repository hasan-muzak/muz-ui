<script setup lang="ts" generic="T extends string | string[]">
import type { AccordionItemData, AccordionProps } from './accordion'
import { AccordionRoot } from 'reka-ui'
import { computed, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import MProvider from '../provider/Provider.vue'
import { ACCORDION_CONTEXT } from './accordion'
import { accordionMaterial } from './accordion.material'
import { accordionNormal } from './accordion.normal'
import MAccordionItem from './AccordionItem.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<AccordionProps>(), {
  collapsible: true,
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  // A union with `false` would otherwise be cast to `false` when absent.
  indicator: 'expand_more',
  indicatorPosition: 'end',
  headingLevel: 3,
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MAccordionItem`s. Replaces `items`. */
  default?: () => unknown
  /** With `items`: replaces each title. */
  title?: (props: { item: AccordionItemData, index: number, open: boolean }) => unknown
  /** With `items`: content of each panel. */
  content?: (props: { item: AccordionItemData, index: number, open: boolean }) => unknown
  /** With `items`: text or a badge before the indicator. */
  trailing?: (props: { item: AccordionItemData, index: number, open: boolean }) => unknown
  /** With `items`: buttons next to each header. */
  actions?: (props: { item: AccordionItemData, index: number, open: boolean }) => unknown
}>()
/** Value of the open item, or an array of values with `multiple`. Works without `v-model`; a plain value is then the initial state. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MAccordion')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const recipe = useThemeRecipe({ material: accordionMaterial, normal: accordionNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  separated: props.separated,
  turnIndicator: !props.indicatorOpen,
}))

const isMultiple = computed(() => props.multiple || Array.isArray(model.value))
const value = computed<string | string[]>(() => {
  if (!isMultiple.value)
    return (model.value as string | undefined) ?? ''
  if (Array.isArray(model.value))
    return model.value
  return model.value === undefined
    ? []
    : [model.value]
})

provide(ACCORDION_CONTEXT, {
  props,
  ui,
  animationDisabled,
  lockedValue: computed(() => !isMultiple.value && !props.collapsible
    ? value.value as string
    : undefined),
})
</script>

<template>
  <!-- Reka reads these settings once, so a change needs a new root. The open state lives here and survives. -->
  <AccordionRoot
    v-bind="$attrs"
    :key="`${isMultiple}-${props.collapsible}`"
    :type="isMultiple ? 'multiple' : 'single'"
    :model-value="value"
    :collapsible="props.collapsible"
    :disabled="props.disabled"
    :unmount-on-hide="props.unmountOnHide"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], !props.separated && surfaceClass(props), props.ui?.root, props.class] })"
    :data-variant="props.variant"
    :data-mz-motion="motionAttr"
    @update:model-value="model = $event as T"
  >
    <!-- The provider renders an element, which has to hand the corners on. -->
    <MProvider local :class="ui.items({ class: props.ui?.items })" :disable-animation="props.disableAnimation">
      <slot>
        <MAccordionItem
          v-for="(item, index) in props.items"
          :key="item.value ?? index"
          :value="item.value ?? String(index)"
          :title="item.title"
          :description="item.description"
          :icon="item.icon"
          :content="item.content"
          :disabled="item.disabled"
          :ui="item.ui"
        >
          <template v-if="$slots.title" #title="{ open }">
            <slot name="title" :item="item" :index="index" :open="open" />
          </template>
          <template v-if="$slots.content" #default="{ open }">
            <slot name="content" :item="item" :index="index" :open="open" />
          </template>
          <template v-if="$slots.trailing" #trailing="{ open }">
            <slot name="trailing" :item="item" :index="index" :open="open" />
          </template>
          <template v-if="$slots.actions" #actions="{ open }">
            <slot name="actions" :item="item" :index="index" :open="open" />
          </template>
        </MAccordionItem>
      </slot>
    </MProvider>
  </AccordionRoot>
</template>
