<script setup lang="ts">
import type { ComponentDefaults } from '../../config'
import type { CardSectionProps } from './card'
import { computed, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import MProvider from '../provider/Provider.vue'
import { cardSectionMaterial } from './card.material'
import { cardSectionNormal } from './card.normal'
import { CARD } from './context'

const _props = withDefaults(defineProps<CardSectionProps>(), { headingLevel: 4 })
defineSlots<{
  /** The content. */
  default?: () => unknown
  /** Replaces the title text. */
  title?: () => unknown
  /** Replaces `description`. */
  description?: () => unknown
  /** At the end of the header. */
  actions?: () => unknown
}>()

const props = useDefaults(_props, 'MCardSection')
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: cardSectionMaterial, normal: cardSectionNormal })
const ui = computed(() => recipe.value({ size: card?.size.value, flush: !!props.flush }))
const defaults: ComponentDefaults = {
  MButton: { size: 'xs' },
  MSelect: { size: 'xs' },
  MTextField: { size: 'xs' },
  MSwitch: { size: 'sm' },
}
</script>

<template>
  <div data-mz-card-section :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="$slots.title || props.title || $slots.description || props.description || $slots.actions" :class="ui.header({ class: props.ui?.header })">
      <div :class="ui.text({ class: props.ui?.text })">
        <component :is="`h${props.headingLevel}`" v-if="$slots.title || props.title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </component>
        <div v-if="$slots.description || props.description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
      </div>
      <div v-if="$slots.actions" :class="ui.actions({ class: props.ui?.actions })">
        <MProvider local :defaults="defaults">
          <slot name="actions" />
        </MProvider>
      </div>
    </div>
    <div v-if="$slots.default" :class="ui.body({ class: props.ui?.body })">
      <slot />
    </div>
  </div>
</template>
