<script setup lang="ts">
import type { Component } from 'vue'
import type { RippleSlots } from '../components/ripple/ripple'
import type { ComponentDefaults } from '../config'
import type { ClassValue } from '../utils/tv'
import type { PrefixedSlots } from '../utils/ui'
import { useIntersectionObserver } from '@vueuse/core'
import { computed, ref, useTemplateRef } from 'vue'
import MIcon from '../components/icon/Icon.vue'
import MProvider from '../components/provider/Provider.vue'
import MRipple from '../components/ripple/Ripple.vue'
import { forwardUi } from '../utils/ui'

/**
 * The inside of a dialog, drawer or popover: a header and actions that stay, content
 * that scrolls between them, and the close button. Not exported.
 */
type Part = 'inner' | 'header' | 'icon' | 'text' | 'title' | 'description' | 'body' | 'actions' | 'close' | 'closeIcon' | 'iconSymbol'

const props = defineProps<{
  /** The component's recipe. */
  recipe: Record<Part, (options?: { class?: ClassValue, hasIcon?: boolean, hasClose?: boolean }) => string>
  /** The component's `ui` prop. */
  ui?: Partial<Record<Part, string>> & PrefixedSlots<'closeRipple', RippleSlots>
  title?: string
  description?: string
  icon?: string
  closable?: boolean
  closeLabel?: string
  /** Title and description elements that connect themselves to the panel. */
  titleAs: Component
  descriptionAs: Component
}>()
const emit = defineEmits<{ close: [reason: 'button' | 'action'] }>()
const slots = defineSlots<{
  default?: (props: { close: () => void }) => unknown
  title?: () => unknown
  description?: () => unknown
  icon?: () => unknown
  actions?: (props: { close: () => void }) => unknown
}>()
const closeRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'closeRipple'))
const ACTION_DEFAULTS: ComponentDefaults = {
  MButton: { variant: 'text' },
}
const hasHeader = computed(() => !!(slots.title || props.title || slots.description || props.description || slots.icon || props.icon))
const close = (): void => emit('close', 'action')

const body = useTemplateRef<HTMLElement>('body')
const start = useTemplateRef<HTMLElement>('start')
const end = useTemplateRef<HTMLElement>('end')
const hiddenAbove = ref(false)
const hiddenBelow = ref(false)
useIntersectionObserver(start, ([entry]) => {
  hiddenAbove.value = !entry!.isIntersecting
}, { root: body })
useIntersectionObserver(end, ([entry]) => {
  hiddenBelow.value = !entry!.isIntersecting
}, { root: body })
</script>

<template>
  <div :class="props.recipe.inner({ class: props.ui?.inner })">
    <div
      v-if="hasHeader"
      :class="props.recipe.header({
        hasIcon: !!($slots.icon || props.icon),
        hasClose: props.closable,
        class: props.ui?.header,
      })"
      :data-divided="hiddenAbove ? '' : undefined"
    >
      <div v-if="$slots.icon || props.icon" :class="props.recipe.icon({ class: props.ui?.icon })">
        <slot name="icon">
          <MIcon :name="props.icon!" :class="props.recipe.iconSymbol({ class: props.ui?.iconSymbol })" />
        </slot>
      </div>
      <div :class="props.recipe.text({ class: props.ui?.text })">
        <component :is="props.titleAs" v-if="$slots.title || props.title" :class="props.recipe.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </component>
        <component :is="props.descriptionAs" v-if="$slots.description || props.description" as="div" :class="props.recipe.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </component>
      </div>
    </div>

    <div v-if="$slots.default" ref="body" :class="props.recipe.body({ hasClose: props.closable && !hasHeader, class: props.ui?.body })">
      <!-- Invisible lines that tell when the body is scrolled to either end: nothing to style. -->
      <div ref="start" class="-mb-px h-px" />
      <slot :close="close" />
      <div ref="end" class="-mt-px h-px" />
    </div>

    <div
      v-if="$slots.actions"
      :class="props.recipe.actions({ class: props.ui?.actions })"
      :data-divided="hiddenBelow ? '' : undefined"
    >
      <MProvider local :defaults="ACTION_DEFAULTS">
        <slot name="actions" :close="close" />
      </MProvider>
    </div>
  </div>

  <!-- Last, so that opening focuses the first field or action rather than this. -->
  <button
    v-if="props.closable"
    type="button"
    :aria-label="props.closeLabel"
    :class="props.recipe.close({ class: props.ui?.close })"
    @click="emit('close', 'button')"
  >
    <MRipple :ui="closeRippleUi" />
    <MIcon name="close" :class="props.recipe.closeIcon({ class: props.ui?.closeIcon })" />
  </button>
</template>
