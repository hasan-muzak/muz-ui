<script setup lang="ts">
import type { RemoveButtonSlots } from '../../internal/remove-button'
import type { SpinnerSlots } from '../../internal/spinner'
import type { AvatarSlots } from '../avatar/avatar'
import type { RippleSlots } from '../ripple/ripple'
import type { ChipProps } from './chip'
import { computed, getCurrentInstance, inject, useAttrs, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import RemoveButton from '../../internal/RemoveButton.vue'
import Spinner from '../../internal/Spinner.vue'
import { useChoice, useGroupOf } from '../../internal/useChoice'
import { CHIP_GROUP, CHIP_GROUP_KIND } from '../../internal/useChoiceGroup'
import { useRemoval } from '../../internal/useRemoval'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import { partAvatarProps } from '../avatar/avatar'
import MAvatar from '../avatar/Avatar.vue'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { CHIP_UI } from './chip'
import { chipMaterial } from './chip.material'
import { chipNormal } from './chip.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChipProps>(), {
  variant: 'outlined',
  size: 'md',
  checkedIcon: 'check',
  removeLabel: 'Remove',
  // Would otherwise be `false` when absent.
  value: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to remove it. Take it out of your data. */
  remove: []
}>()
defineSlots<{
  /** Text. */
  default?: () => unknown
  /** Replaces the icon or picture. */
  leading?: () => unknown
  /** Replaces the trailing icon. */
  trailing?: () => unknown
}>()
/** Whether it is selected. With it, the chip is a checkbox instead of a button. */
const model = defineModel<boolean | undefined>({ default: undefined })

const props = useDefaults(_props, 'MChip')
const attrs = useAttrs()
const id = useId()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chipMaterial, normal: chipNormal })

// A button, or a native checkbox or radio button: by what it was given, for good.
const given = getCurrentInstance()!.vnode.props ?? {}
const group = props.value === undefined
  ? undefined
  : useGroupOf(CHIP_GROUP)
const kind = inject(CHIP_GROUP_KIND, undefined)
const initial = model.value
const choice = group || 'modelValue' in given || 'model-value' in given
  ? useChoice({
      props,
      group,
      checked: () => group
        ? group.isChecked(props.value)
        : !!model.value,
      change(checked) {
        if (group)
          group.toggle(props.value, checked)
        else
          model.value = checked
      },
      reset() {
        model.value = initial
      },
    })
  : undefined

const single = computed(() => !!group && !kind?.multiple())
const disabled = computed(() => choice
  ? choice.disabled.value
  : !!props.disabled)
const loading = computed(() => choice
  ? choice.loading.value
  : !!props.loading)
/** Cannot be pressed now. */
const inactive = computed(() => disabled.value || loading.value || !!choice?.busy.value)

/** The browser has no way back from a selected radio button. A press on another one comes here before the model knows of it. */
function clear(event: Event): boolean {
  const clears = single.value && !event.defaultPrevented && !choice!.busy.value && choice!.checked.value && kind!.clearable()
  if (clears)
    group!.toggle(props.value, false)
  return clears
}
function onInputClick(event: Event): void {
  choice!.onClick(event)
  clear(event)
}
// Not every browser turns Space on a selected radio button into a click.
let spaceClears = false
function onInputKeydown(event: KeyboardEvent): void {
  choice!.onKeydown(event)
  if (event.key !== ' ' || event.repeat)
    return
  spaceClears = clear(event)
  if (spaceClears)
    event.preventDefault()
}
function onInputKeyup(event: KeyboardEvent): void {
  if (event.key === ' ' && spaceClears)
    event.preventDefault()
  spaceClears = false
}

const tag = computed(() => choice
  ? 'label'
  : props.as ?? (props.href
    ? 'a'
    : 'button'))
const isNativeButton = computed(() => tag.value === 'button')
/** Classes and styles are the root's, the rest belongs to what can be pressed. */
const rest = computed(() => {
  const { style: _style, ...others } = attrs
  return others
})
const actionAttrs = computed(() => choice
  ? {}
  : {
      ...rest.value,
      'type': isNativeButton.value
        ? 'button'
        : undefined,
      'href': inactive.value
        ? undefined
        : props.href,
      'disabled': (isNativeButton.value && inactive.value) || undefined,
      'aria-disabled': !isNativeButton.value && inactive.value
        ? 'true'
        : undefined,
      'aria-busy': loading.value
        ? 'true'
        : undefined,
      'data-mz-action': '',
    })
// `checked` is in an object because Vue writes a binding of its own while
// hydrating, which would undo a click made before that.
const inputAttrs = computed(() => ({
  ...rest.value,
  checked: choice?.checked.value,
}))

const hasIcon = computed(() => !!(props.icon || props.avatar))
const checkedIcon = computed(() => choice && props.checkedIcon
  ? props.checkedIcon
  : undefined)
/** With a remove button the spinner is there, and nothing moves. */
const spinsInFront = computed(() => loading.value && !props.removable)
const leading = computed(() => props.avatar
  ? 'avatar'
  : props.icon || spinsInFront.value
    ? 'icon'
    : checkedIcon.value
      ? 'check'
      : undefined)

const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  leading: leading.value,
  checkable: !!checkedIcon.value,
  removable: props.removable,
  colored: !!props.color,
  selectable: !!choice,
}))
// A group's `chip*` parts first, then the chip's own.
const groupUi = inject(CHIP_UI, undefined)
const parts = computed(() => mergeUi(groupUi?.value, props.ui))
const rippleUi = computed(() => forwardUi<RippleSlots>(parts.value, 'ripple'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(parts.value, 'spinner'))
// Their roots are this one's `avatar` and `remove` parts, given as their class.
const avatarUi = computed(() => ({
  ...forwardUi<AvatarSlots>(parts.value, 'avatar'),
  root: undefined,
}))
const removeUi = computed(() => ({
  ...forwardUi<RemoveButtonSlots>(parts.value, 'remove'),
  root: undefined,
}))

const root = useTemplateRef<HTMLElement>('root')
const { onKeydown } = useRemoval(root, {
  enabled: () => !!props.removable && !inactive.value,
  remove: () => emit('remove'),
})
</script>

<template>
  <span
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[choice?.invalid.value ? 'error' : props.color ?? 'primary'], props.radius && RADIUS_CLASS[props.radius], parts?.root, props.class] })"
    :style="$attrs.style as string"
    :data-variant="props.variant"
    :data-state="choice ? choice.checked.value ? 'checked' : 'unchecked' : undefined"
    :data-active="props.active ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-loading="loading ? '' : undefined"
    :data-invalid="choice?.invalid.value ? '' : undefined"
    :data-mz-removable="props.removable ? '' : undefined"
    :data-mz-motion="motionAttr"
    @keydown="onKeydown"
  >
    <component
      :is="tag"
      v-bind="actionAttrs"
      :data-disabled="inactive ? '' : undefined"
      :class="ui.action({ class: parts?.action })"
    >
      <MRipple :ui="rippleUi" />
      <!-- It covers the chip, so that a press is one native click and not also one of the label. -->
      <input
        v-if="choice"
        v-bind="inputAttrs"
        :ref="choice.setInput"
        :type="single ? 'radio' : 'checkbox'"
        :name="choice.name.value"
        :value="props.value"
        :disabled="disabled"
        :required="choice.required.value"
        :aria-disabled="choice.busy.value ? 'true' : undefined"
        :aria-busy="loading ? 'true' : undefined"
        :aria-invalid="choice.invalid.value ? 'true' : undefined"
        data-mz-action
        :class="ui.input({ class: parts?.input })"
        @change="choice.onChange"
        @click="onInputClick"
        @keydown="onInputKeydown"
        @keyup="onInputKeyup"
      >
      <slot v-if="$slots.leading && !spinsInFront" name="leading" />
      <span v-else-if="leading" :class="ui.leading({ class: parts?.leading })">
        <Spinner v-if="spinsInFront" :still="animationDisabled" :ui="spinnerUi" />
        <template v-else>
          <span v-if="hasIcon" :class="ui.iconBox({ class: parts?.iconBox })">
            <MAvatar v-if="props.avatar" v-bind="partAvatarProps(props.avatar, props.label)" :class="ui.avatar({ class: parts?.avatar })" :ui="avatarUi" />
            <MIcon v-else :name="props.icon!" :class="ui.icon({ class: parts?.icon })" />
          </span>
          <MIcon v-if="checkedIcon" :name="checkedIcon" :class="ui.check({ class: parts?.check })" />
        </template>
      </span>
      <span :id="`${id}-label`" :class="ui.label({ class: parts?.label })"><slot>{{ props.label }}</slot></span>
      <slot name="trailing">
        <MIcon v-if="props.trailingIcon" :name="props.trailingIcon" :class="ui.trailingIcon({ class: parts?.trailingIcon })" />
      </slot>
    </component>
    <RemoveButton
      v-if="props.removable"
      :label="props.removeLabel ?? 'Remove'"
      :label-id="`${id}-label`"
      :disabled="disabled"
      :loading="loading"
      :still="animationDisabled"
      :class="ui.remove({ class: parts?.remove })"
      :ui="removeUi"
      @remove="emit('remove')"
    />
  </span>
</template>
