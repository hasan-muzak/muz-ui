<script setup lang="ts">
import type { RippleSlots } from '../ripple/ripple'
import type { AccordionItemProps, AccordionItemSlots } from './accordion'
import { AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from 'reka-ui'
import { computed, inject, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { surfaceClass } from '../../utils/surface'
import { forwardUi, mergeUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
import { ACCORDION_CONTEXT } from './accordion'

const _props = withDefaults(defineProps<AccordionItemProps>(), {
  unmountOnHide: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Content of the panel. Replaces `content`. */
  default?: (props: { open: boolean }) => unknown
  /** Replaces the title text. */
  title?: (props: { open: boolean }) => unknown
  /** Replaces the leading icon. */
  icon?: (props: { open: boolean }) => unknown
  /** Text or a badge before the indicator. It is inside the trigger, so nothing clickable. */
  trailing?: (props: { open: boolean }) => unknown
  /** Replaces the indicator. */
  indicator?: (props: { open: boolean }) => unknown
  /** Buttons next to the header. They are outside the trigger, so they do not toggle the item. */
  actions?: (props: { open: boolean }) => unknown
}>()

const props = useDefaults(_props, 'MAccordionItem')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const accordion = inject(ACCORDION_CONTEXT)
if (!accordion)
  throw new Error('MAccordionItem must be used inside MAccordion.')
const { props: root, ui, lockedValue } = accordion

const id = useId()
const value = computed(() => props.value ?? id)

/** Classes from the accordion's `ui`, then the item's own. */
const part = (name: keyof AccordionItemSlots) => [root.ui?.[name], props.ui?.[name]]
/** The ripple's parts, from the accordion and then this item. */
const rippleUi = computed(() => mergeUi(forwardUi<RippleSlots>(root.ui, 'ripple'), forwardUi<RippleSlots>(props.ui, 'ripple')))

const hasIcon = computed(() => !!(slots.icon || props.icon))
const hasIndicator = computed(() => !!slots.indicator || root.indicator !== false)
const indicatorFirst = computed(() => root.indicatorPosition === 'start')
const leads = computed(() => Number(hasIcon.value) + Number(hasIndicator.value && indicatorFirst.value))
const indicatorIcon = (open: boolean): string => (open && root.indicatorOpen) || root.indicator || 'expand_more'
</script>

<template>
  <AccordionItem
    v-slot="{ open }"
    :value="value"
    :disabled="props.disabled"
    :unmount-on-hide="props.unmountOnHide"
    :class="ui.item({ class: [root.separated && surfaceClass(root), ...part('item'), props.class] })"
    :data-mz-motion="motionAttr"
  >
    <!-- The provider renders an element, which has to hand the corners on. -->
    <MProvider local :class="ui.inner({ class: part('inner') })" :disable-animation="props.disableAnimation">
      <AccordionHeader :as="`h${root.headingLevel}`" :class="ui.header({ class: part('header') })">
        <AccordionTrigger
          :class="ui.trigger({ class: part('trigger') })"
          :aria-disabled="lockedValue === value ? 'true' : undefined"
        >
          <MRipple :ui="rippleUi" />
          <span v-if="hasIndicator && indicatorFirst" :class="ui.indicator({ class: part('indicator') })">
            <slot name="indicator" :open="open"><MIcon :name="indicatorIcon(open)" /></slot>
          </span>
          <span v-if="hasIcon" :class="ui.icon({ class: part('icon') })">
            <slot name="icon" :open="open"><MIcon :name="props.icon!" /></slot>
          </span>
          <span :class="ui.text({ class: part('text') })">
            <span :class="ui.title({ class: part('title') })">
              <slot name="title" :open="open">{{ props.title }}</slot>
            </span>
            <span v-if="props.description" :class="ui.description({ class: part('description') })">{{ props.description }}</span>
          </span>
          <span v-if="$slots.trailing" :class="ui.trailing({ class: part('trailing') })">
            <slot name="trailing" :open="open" />
          </span>
          <span v-if="hasIndicator && !indicatorFirst" :class="ui.indicator({ class: part('indicator') })">
            <slot name="indicator" :open="open"><MIcon :name="indicatorIcon(open)" /></slot>
          </span>
        </AccordionTrigger>
        <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
          <slot name="actions" :open="open" />
        </div>
      </AccordionHeader>
      <AccordionContent :class="ui.content({ animated: !animationDisabled, class: part('content') })">
        <div :class="ui.body({ class: part('body') })" :style="{ '--mz-leads': leads }">
          <slot :open="open">
            {{ props.content }}
          </slot>
        </div>
      </AccordionContent>
    </MProvider>
  </AccordionItem>
</template>
