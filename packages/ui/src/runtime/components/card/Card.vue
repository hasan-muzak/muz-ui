<script setup lang="ts">
import type { ComponentDefaults } from '../../config'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { RippleSlots } from '../ripple/ripple'
import type { TooltipSlots } from '../tooltip/tooltip'
import type { CardProps } from './card'
import { computed, inject, provide, useAttrs, useId, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLink } from '../../internal/useLink'
import { toLength } from '../../utils/length'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { cardMaterial } from './card.material'
import { cardNormal } from './card.normal'
import { CARD, CARD_GROUP } from './context'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CardProps>(), {
  mediaPlacement: 'top',
  mediaWidth: 160,
  loadingLabel: 'Loading',
  infoLabel: 'About this',
  headingLevel: 3,
  as: 'div',
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** The content. `MCardSection`s in it go from edge to edge, with lines between them. */
  default?: () => unknown
  /** Replaces the icon before the title. */
  leading?: () => unknown
  /** Replaces the title text. Has room for a badge. */
  title?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** At the end of the header: buttons, a switch, a select. They default to a size that fits. */
  actions?: () => unknown
  /** A picture or chart that goes to the edges. See `mediaPlacement`. */
  media?: () => unknown
  /** Below the content. */
  footer?: () => unknown
}>()
/** With `collapsible`: whether it is open. Works without `v-model` too. */
const open = defineModel<boolean>('open', { default: true })

const props = useDefaults(_props, 'MCard')
const attrs = useAttrs()
const slots = useSlots()
const id = useId()
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: cardMaterial, normal: cardNormal })
const link = useLink(props)

const group = inject(CARD_GROUP, undefined)
const look = computed(() => group?.look.value ?? {})
const joined = computed(() => !!group?.joined.value)
const layout = computed(() => joined.value
  ? 'plain'
  : props.layout ?? look.value.layout ?? 'plain')
const size = computed(() => props.size ?? look.value.size ?? 'md')
const color = computed(() => props.color ?? look.value.color ?? (props.active
  ? 'primary'
  : 'neutral'))

provide(CARD, { size })
// A card in a card is not one of the group.
provide(CARD_GROUP, undefined)

const hasTitle = computed(() => !!(slots.title || props.title))
const hasHeader = computed(() => hasTitle.value || !!(slots.description || props.description || slots.actions || slots.leading || props.icon))
const hasMedia = computed(() => !!slots.media)
const isPressable = computed(() => !!(props.pressable || link.value))

const ui = computed(() => recipe.value({
  variant: props.variant ?? look.value.variant,
  layout: layout.value,
  size: size.value,
  titleVariant: props.titleVariant ?? look.value.titleVariant ?? (layout.value === 'plain'
    ? 'title'
    : 'label'),
  headed: hasHeader.value && layout.value === 'plain' && !props.divided,
  bare: layout.value === 'plain' && !slots.default && hasMedia.value && props.mediaPlacement === 'bottom',
  divided: !!props.divided,
  flush: !!props.flush,
  framed: !!props.framed,
  active: !!props.active,
  media: hasMedia.value
    ? props.mediaPlacement
    : undefined,
  pressable: isPressable.value,
  collapsible: !!props.collapsible,
  open: open.value,
  disabled: !!props.disabled,
  joined: joined.value,
}))
/** The line of `loading`, whose own part is `loader`. */
const loaderUi = computed(() => ({
  ...forwardUi<ProgressBarSlots>(props.ui, 'loader'),
  root: undefined,
}))
/** The tooltip of `info`. */
const tooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'tooltip'))
const coverRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'coverRipple'))

/** For the box, which is the root or the panel. */
const radius = computed(() => {
  const value = props.radius ?? look.value.radius
  return !joined.value && value && RADIUS_CLASS[value]
})
const surface = computed(() => {
  const { elevation = look.value.elevation, bordered = look.value.bordered } = props
  return {
    shadow: !joined.value && surfaceClass({ elevation }),
    line: !joined.value && surfaceClass({ bordered }, { noLine: 'border-transparent' }),
  }
})

/** What belongs to the button or link goes to it, the rest to the card. */
const parts = computed(() => {
  const cover: Record<string, unknown> = {}
  const root: Record<string, unknown> = {}
  for (const [name, value] of Object.entries(attrs)) {
    (isPressable.value && /^on[A-Z]|^aria-|^(?:target|rel|download|replace|type|form|name|value)$/.test(name)
      ? cover
      : root)[name] = value
  }
  return { cover, root }
})
const cover = computed(() => {
  if (!isPressable.value)
    return undefined
  const isLink = !!link.value && !props.disabled
  return {
    is: isLink
      ? link.value!.is
      : link.value
        ? 'a'
        : 'button',
    attrs: {
      ...(isLink && link.value!.attrs),
      ...(!link.value && { type: 'button', disabled: props.disabled }),
      ...(link.value && props.disabled && { 'role': 'link', 'aria-disabled': 'true' }),
      'aria-labelledby': attrs['aria-label']
        ? undefined
        : `${id}-${hasTitle.value
          ? 'title'
          : 'main'}`,
      'aria-describedby': slots.description || props.description
        ? `${id}-description`
        : undefined,
      ...(props.disabled && link.value
        ? {}
        : parts.value.cover),
    },
  }
})

/** What is in a header is smaller than on a page. */
const defaults: ComponentDefaults = {
  MButton: { size: 'xs' },
  MSelect: { size: 'xs' },
  MTextField: { size: 'xs' },
  MSwitch: { size: 'sm' },
}
</script>

<template>
  <component
    :is="props.as"
    v-bind="parts.root"
    :class="ui.root({ class: [
      TONE_CLASS[color],
      layout !== 'outside' && radius,
      ...(layout !== 'outside' && surface.shadow || []),
      ...(layout !== 'outside' && surface.line || []),
      props.ui?.root,
      props.class,
    ] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-active="props.active ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :class="ui.wrapper({ class: props.ui?.wrapper })" :disable-animation="props.disableAnimation">
      <component :is="cover.is" v-if="cover" v-bind="cover.attrs" :class="ui.cover({ class: props.ui?.cover })" :data-disabled="props.disabled ? '' : undefined">
        <MRipple v-if="!props.disabled" :ui="coverRippleUi" />
      </component>
      <MProgressBar v-if="props.loading" size="xs" radius="none" :color="color === 'neutral' ? 'primary' : color" :aria-label="props.loadingLabel" :ui="loaderUi" :class="ui.loader({ class: props.ui?.loader })" />

      <div v-if="hasMedia && layout === 'plain' && props.mediaPlacement !== 'bottom'" :class="ui.media({ class: props.ui?.media })" :style="{ '--mz-card-media': toLength(props.mediaWidth) }">
        <slot name="media" />
      </div>

      <div :id="cover && !hasTitle ? `${id}-main` : undefined" :class="ui.main({ class: props.ui?.main })">
        <div v-if="hasHeader" :class="ui.header({ class: props.ui?.header })">
          <button
            v-if="props.collapsible"
            type="button"
            :class="ui.cover({ class: ['pointer-events-auto', props.ui?.cover] })"
            :aria-labelledby="hasTitle ? `${id}-title` : undefined"
            :aria-expanded="open"
            :aria-controls="`${id}-content`"
            @click="open = !open"
          >
            <MRipple :ui="coverRippleUi" />
          </button>
          <span v-if="$slots.leading || props.icon" :class="ui.icon({ class: props.ui?.icon })">
            <slot name="leading"><MIcon :name="props.icon!" :class="ui.iconSymbol({ class: props.ui?.iconSymbol })" /></slot>
          </span>
          <div :class="ui.text({ class: props.ui?.text })">
            <component :is="`h${props.headingLevel}`" v-if="hasTitle" :id="`${id}-title`" :class="ui.title({ class: props.ui?.title })">
              <slot name="title">
                {{ props.title }}
              </slot>
              <MTooltip v-if="props.info" :text="props.info" :ui="tooltipUi">
                <button type="button" :class="ui.info({ class: props.ui?.info })" :aria-label="props.infoLabel">
                  <MIcon name="info" :class="ui.infoSymbol({ class: props.ui?.infoSymbol })" />
                </button>
              </MTooltip>
            </component>
            <div v-if="$slots.description || props.description" :id="`${id}-description`" :class="ui.description({ class: props.ui?.description })">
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
          <MIcon v-if="props.collapsible" name="expand_more" :class="ui.arrow({ class: props.ui?.arrow })" />
        </div>

        <div
          v-if="$slots.default || $slots.footer || (hasMedia && (layout !== 'plain' || props.mediaPlacement === 'bottom'))"
          :id="props.collapsible ? `${id}-content` : undefined"
          :class="ui.fold({ class: props.ui?.fold })"
          :inert="props.collapsible && !open ? true : undefined"
        >
          <div :class="ui.inner({ class: props.ui?.inner })">
            <div
              v-if="$slots.default || hasMedia"
              :class="ui.panel({ class: [
                layout !== 'plain' && radius,
                ...(layout === 'outside' && surface.shadow || []),
                ...(layout !== 'plain' && surface.line || []),
                props.ui?.panel,
              ] })"
            >
              <div v-if="hasMedia && layout !== 'plain' && props.mediaPlacement !== 'bottom'" :class="ui.media({ class: props.ui?.media })" :style="{ '--mz-card-media': toLength(props.mediaWidth) }">
                <slot name="media" />
              </div>
              <div v-if="$slots.default" :class="ui.body({ class: props.ui?.body })">
                <slot />
              </div>
              <div v-if="hasMedia && props.mediaPlacement === 'bottom'" :class="ui.media({ class: ['mt-auto', props.ui?.media] })">
                <slot name="media" />
              </div>
            </div>
            <div v-if="$slots.footer" :class="ui.footer({ class: props.ui?.footer })">
              <slot name="footer" />
            </div>
          </div>
        </div>
      </div>
    </MProvider>
  </component>
</template>
