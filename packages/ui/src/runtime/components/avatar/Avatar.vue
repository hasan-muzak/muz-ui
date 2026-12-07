<script setup lang="ts">
import type { RippleSlots } from '../ripple/ripple'
import type { AvatarProps } from './avatar'
import { computed, onMounted, shallowRef, useSlots, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLink } from '../../internal/useLink'
import { toLength } from '../../utils/length'
import { colorOf, initialsOf } from '../../utils/person'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { avatarMaterial } from './avatar.material'
import { avatarNormal } from './avatar.normal'

const _props = withDefaults(defineProps<AvatarProps>(), {
  variant: 'tonal',
  color: 'neutral',
  size: 'md',
  icon: 'person',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the picture, for an image component such as `NuxtImg`, or a few characters. */
  default?: () => unknown
  /** Something at the corner, such as an icon or a small avatar. It is made to fit. */
  badge?: () => unknown
}>()

const props = useDefaults(_props, 'MAvatar')
/** The ripple's parts; its root is this one's `ripple`, given as its class. */
const rippleUi = computed(() => ({
  ...forwardUi<RippleSlots>(props.ui, 'ripple'),
  root: undefined,
}))
const slots = useSlots()
const context = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: avatarMaterial, normal: avatarNormal })
const link = useLink(props)

const tag = computed(() => props.as ?? link.value?.is ?? 'span')
const isPressable = computed(() => !!(props.as || link.value))

/** The address that could not be loaded. Another one gets its own chance. */
const broken = shallowRef<string>()
const image = useTemplateRef<HTMLImageElement>('image')
// It can have failed before there was anyone to listen.
onMounted(() => {
  const el = image.value
  const { src } = props
  if (el?.complete && !el.naturalWidth)
    el.decode?.().catch(() => image.value === el && props.src === src && onError())
})
function onError(): void {
  broken.value = props.src ?? undefined
}
watch(() => props.src, () => {
  broken.value = undefined
})

const letters = computed(() => props.initials
  ? [props.initials]
  : initialsOf(props.name ?? '', context.locale.value))
const content = computed(() => slots.default
  ? 'slot'
  : props.src && broken.value !== props.src
    ? 'image'
    : letters.value.length
      ? 'letters'
      : 'icon')
const label = computed(() => props.alt ?? props.name ?? '')
const tone = computed(() => {
  const color = props.color === 'auto'
    ? props.name && colorOf(props.name)
    : props.color
  return color === 'inherit'
    ? '[--mz-on-tone-container:currentColor] [--mz-tone:currentColor]'
    : TONE_CLASS[color || 'neutral']
})

const style = computed(() => ({
  '--mz-avatar': typeof props.size === 'number'
    ? toLength(props.size)
    : undefined,
  '--mz-avatar-font': toLength(props.fontSize),
}))

const ui = computed(() => recipe.value({
  variant: props.variant,
  size: typeof props.size === 'number'
    ? undefined
    : props.size,
  content: content.value,
  pressable: isPressable.value,
  badge: slots.badge
    ? 'slot'
    : props.status && 'dot',
  round: !props.radius || (props.radius === 'full' && context.shape.value !== 'sharp'),
}))
</script>

<template>
  <component
    :is="tag"
    v-bind="link?.attrs"
    :type="tag === 'button' ? 'button' : undefined"
    :class="ui.root({ class: [tone, props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :style="style"
    :data-variant="props.variant"
    :data-content="content"
    :data-mz-motion="motionAttr"
  >
    <span :class="ui.box({ class: props.ui?.box })">
      <slot>
        <img
          v-if="content === 'image'"
          ref="image"
          :key="props.src!"
          :src="props.src!"
          :srcset="props.srcset"
          :alt="label"
          decoding="async"
          draggable="false"
          :class="ui.image({ class: props.ui?.image })"
          @error="onError"
        >
        <!-- One letter where two would be too small to read. -->
        <span
          v-else-if="content === 'letters'"
          :role="label ? 'img' : undefined"
          :aria-label="label || undefined"
          :aria-hidden="label ? undefined : 'true'"
          translate="no"
          :class="ui.initials({ class: props.ui?.initials })"
        >{{ letters[0] }}<span v-if="letters[1]" :class="ui.secondInitial({ class: props.ui?.secondInitial })">{{ letters[1] }}</span></span>
        <MIcon v-else :name="props.icon ?? 'person'" :label="label || undefined" :class="ui.icon({ class: props.ui?.icon })" />
      </slot>
    </span>
    <MRipple v-if="isPressable" :class="ui.ripple({ class: props.ui?.ripple })" :ui="rippleUi" />
    <span v-if="$slots.badge" :class="ui.badge({ class: props.ui?.badge })"><slot name="badge" /></span>
    <span
      v-else-if="props.status"
      :role="props.statusLabel ? 'img' : undefined"
      :aria-label="props.statusLabel"
      :class="ui.badge({ class: [TONE_CLASS[props.status], props.ui?.badge] })"
    />
  </component>
</template>
