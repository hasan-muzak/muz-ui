<script setup lang="ts">
import type { TagProps } from './tag'
import { computed, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import RemoveButton from '../../internal/RemoveButton.vue'
import Spinner from '../../internal/Spinner.vue'
import { useRemoval } from '../../internal/useRemoval'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { partAvatarProps } from '../avatar/avatar'
import MAvatar from '../avatar/Avatar.vue'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { tagMaterial } from './tag.material'
import { tagNormal } from './tag.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TagProps>(), {
  variant: 'tonal',
  color: 'neutral',
  size: 'md',
  removeLabel: 'Remove',
  dot: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to remove it. Take it out of your data. */
  remove: []
}>()
defineSlots<{
  /** Text. */
  default?: () => unknown
  /** Replaces the dot, icon or picture. */
  leading?: () => unknown
}>()

const props = useDefaults(_props, 'MTag')
const attrs = useAttrs()
const id = useId()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: tagMaterial, normal: tagNormal })

const pressable = computed(() => !!(props.href || props.as))
const tag = computed(() => props.as ?? (props.href
  ? 'a'
  : 'span'))
const isNativeButton = computed(() => tag.value === 'button')
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  pressable: pressable.value,
  removable: props.removable,
}))

const root = useTemplateRef<HTMLElement>('root')
const { onKeydown } = useRemoval(root, {
  enabled: () => !!props.removable && !props.disabled && !props.loading,
  remove: () => emit('remove'),
})
/** Classes and styles are the root's, the rest belongs to what can be pressed. */
const rest = computed(() => {
  const { style: _style, ...others } = attrs
  return others
})
</script>

<template>
  <span
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'neutral'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :style="$attrs.style as string"
    :data-variant="props.variant"
    :data-disabled="props.disabled ? '' : undefined"
    :data-loading="props.loading ? '' : undefined"
    :data-mz-removable="props.removable ? '' : undefined"
    :data-mz-motion="motionAttr"
    @keydown="onKeydown"
  >
    <component
      :is="tag"
      v-bind="rest"
      :type="isNativeButton ? 'button' : undefined"
      :href="props.disabled ? undefined : props.href"
      :disabled="isNativeButton && props.disabled ? true : undefined"
      :aria-disabled="pressable && !isNativeButton && props.disabled ? 'true' : undefined"
      :aria-busy="props.loading && !props.removable ? 'true' : undefined"
      :data-disabled="props.disabled ? '' : undefined"
      :data-mz-action="pressable ? '' : undefined"
      :class="ui.action({ class: props.ui?.action })"
    >
      <MRipple v-if="pressable" />
      <Spinner v-if="props.loading && !props.removable" :still="animationDisabled" :class="ui.icon({ class: props.ui?.icon })" />
      <slot v-else name="leading">
        <MAvatar v-if="props.avatar" v-bind="partAvatarProps(props.avatar, props.label)" :class="ui.avatar({ class: props.ui?.avatar })" />
        <MIcon v-else-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
        <span
          v-else-if="props.dot"
          aria-hidden="true"
          :class="ui.dot({ class: props.ui?.dot })"
          :style="typeof props.dot === 'string' ? { backgroundColor: props.dot } : undefined"
        />
      </slot>
      <span :id="`${id}-label`" class="contents">
        <!-- The colon is for screen readers; the line stands for it on the screen. -->
        <span v-if="props.name" :class="ui.name({ class: props.ui?.name })">{{ props.name }}<span class="sr-only">: </span></span>
        <span :class="ui.label({ class: props.ui?.label })"><slot>{{ props.label }}</slot></span>
      </span>
    </component>
    <RemoveButton
      v-if="props.removable"
      :label="props.removeLabel ?? 'Remove'"
      :label-id="`${id}-label`"
      :disabled="props.disabled"
      :loading="props.loading"
      :still="animationDisabled"
      :class="ui.remove({ class: props.ui?.remove })"
      @remove="emit('remove')"
    />
  </span>
</template>
