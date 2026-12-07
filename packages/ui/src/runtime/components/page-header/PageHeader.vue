<script setup lang="ts">
import type { BreadcrumbSlots } from '../breadcrumb/breadcrumb'
import type { ButtonSlots } from '../button/button'
import type { PageHeaderProps } from './page-header'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLink } from '../../internal/useLink'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MBreadcrumb from '../breadcrumb/Breadcrumb.vue'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import { pageHeaderMaterial } from './page-header.material'
import { pageHeaderNormal } from './page-header.normal'

const _props = withDefaults(defineProps<PageHeaderProps>(), {
  backLabel: 'Back',
  color: 'primary',
  level: 1,
  size: 'md',
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Replaces the breadcrumb. */
  breadcrumb?: () => unknown
  /** Replaces the back button and the icon, such as an avatar or a logo. */
  leading?: () => unknown
  /** Replaces the text of the title. The heading stays. */
  title?: () => unknown
  /** Beside the title, such as a badge or a tag for its state. */
  meta?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Buttons at the end, below the title when there is no room. */
  actions?: () => unknown
  /** Below the rest, such as tabs or filters. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MPageHeader')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: pageHeaderMaterial, normal: pageHeaderNormal })
const ui = computed(() => recipe.value({ size: props.size }))
const part = (name: keyof NonNullable<PageHeaderProps['ui']>) => props.ui?.[name]

/** A route through the router, or an address without one. */
const backLink = useLink({
  get to() {
    return props.back
  },
})
const heading = computed(() => `h${props.level}`)
const CONTROL_SIZE = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'md',
  xl: 'lg',
} as const
const controlSize = computed(() => CONTROL_SIZE[props.size])
// The parts of the breadcrumb and the back button. Their roots: the breadcrumb's is drawn inside this one's
// `breadcrumb` box, so `breadcrumb` stays the box; the button's is this one's `back`.
const breadcrumbUi = computed(() => ({
  ...forwardUi<BreadcrumbSlots>(props.ui, 'breadcrumb'),
  root: undefined,
}))
const backUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'back'),
  root: undefined,
}))
</script>

<template>
  <header
    :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.class] })"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.breadcrumb || props.breadcrumb?.length" :class="ui.breadcrumb({ class: part('breadcrumb') })">
      <slot name="breadcrumb">
        <MBreadcrumb :items="props.breadcrumb" :size="controlSize" :disable-animation="animationDisabled" :ui="breadcrumbUi" />
      </slot>
    </div>
    <div :class="ui.main({ class: part('main') })">
      <div :class="ui.lead({ class: part('lead') })">
        <slot name="leading">
          <MButton
            v-if="backLink"
            :as="backLink.is"
            v-bind="backLink.attrs"
            variant="text"
            icon="arrow_back"
            :size="controlSize"
            :aria-label="props.backLabel"
            :disable-animation="animationDisabled"
            :class="ui.back({ class: part('back') })"
            :ui="backUi"
          />
          <span v-if="props.icon" :class="ui.icon({ class: part('icon') })" aria-hidden="true">
            <MIcon :name="props.icon" :class="ui.iconSymbol({ class: part('iconSymbol') })" />
          </span>
        </slot>
        <div :class="ui.text({ class: part('text') })">
          <div v-if="slots.meta" :class="ui.heading({ class: part('heading') })">
            <component :is="heading" :class="ui.title({ class: part('title') })">
              <slot name="title">
                {{ props.title }}
              </slot>
            </component>
            <div :class="ui.meta({ class: part('meta') })">
              <slot name="meta" />
            </div>
          </div>
          <component :is="heading" v-else :class="ui.title({ class: part('title') })">
            <slot name="title">
              {{ props.title }}
            </slot>
          </component>
          <div v-if="$slots.description || props.description" :class="ui.description({ class: part('description') })">
            <slot name="description">
              {{ props.description }}
            </slot>
          </div>
        </div>
      </div>
      <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
        <slot name="actions" />
      </div>
    </div>
    <div v-if="$slots.default" :class="ui.bottom({ class: part('bottom') })">
      <slot />
    </div>
  </header>
</template>
