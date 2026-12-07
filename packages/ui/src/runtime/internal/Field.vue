<script setup lang="ts">
import type { FieldProps } from '../components/field/field'
import type { RippleSlots } from '../components/ripple/ripple'
import type { ComponentDefaults } from '../config'
import type { SpinnerSlots } from './spinner'
import { computed, useTemplateRef } from 'vue'
import { fieldMaterial } from '../components/field/field.material'
import { fieldNormal } from '../components/field/field.normal'
import MIcon from '../components/icon/Icon.vue'
import MProvider from '../components/provider/Provider.vue'
import { useMuzContext } from '../composables/useMuz'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { RADIUS_CLASS, RADIUS_TOP_CLASS } from '../utils/radius'
import { baseTheme } from '../utils/themes'
import { TONE_CLASS } from '../utils/tone'
import { forwardUi } from '../utils/ui'
import Spinner from './Spinner.vue'

/**
 * What every field has in common: the label, the box around a control, and the
 * text below. Not exported. The control is in the default slot, gets what it needs
 * from there, and marks itself `data-mz-input`.
 *
 * The label floats with CSS: the control is `:placeholder-shown` or it is not. So it
 * is right before any script runs, and when the browser fills the field in.
 */
const { settings, id, describedBy, error, prefix, suffix, multiline, controls, kind, tags, counter, still, motionAttr } = defineProps<{
  /** The component's props, with the provider's defaults. */
  settings: FieldProps
  id: string
  /** Ids from outside. */
  describedBy?: string
  error?: string
  prefix?: string
  suffix?: string
  /** The text can have more than one line. */
  multiline?: boolean
  /** Buttons that change a number. */
  controls?: 'stacked' | 'split' | 'none'
  /** The control is a button, and a press on the label must not press it. */
  kind?: 'button'
  /** There are tags before the control. They can need more than one line. */
  tags?: boolean
  /** Text of the counter. */
  counter?: string
  /** Animations are off. */
  still?: boolean
  motionAttr?: 'none' | 'full'
}>()
const emit = defineEmits<{
  /** The box was pressed next to the control. */
  press: []
  /** The box, or something in it, was clicked. */
  open: [event: MouseEvent]
}>()
const slots = defineSlots<{
  default?: (props: { control: Record<string, unknown>, inputClass: string, floating: boolean, tagClass: string, placeholderClass: string }) => unknown
  label?: () => unknown
  leading?: () => unknown
  prefix?: () => unknown
  suffix?: () => unknown
  /** The component's own buttons. */
  buttons?: (props: { button: string, buttonIcon: string, buttonRipple: RippleSlots | undefined }) => unknown
  trailing?: (props: { button: string, buttonIcon: string, buttonRipple: RippleSlots | undefined }) => unknown
  /** At the edges of the box. */
  start?: (props: { steps: string, step: string, stepIcon: string }) => unknown
  end?: (props: { steps: string, step: string, stepIcon: string }) => unknown
  description?: () => unknown
}>()

const context = useMuzContext()
const hasLabel = computed(() => !!(slots.label || settings.label))
const placement = computed(() => settings.labelPlacement ?? (baseTheme(context.theme.value) === 'material'
  ? 'floating'
  : 'top'))
const isFloating = computed(() => hasLabel.value && placement.value === 'floating')
const variant = computed(() => settings.variant ?? 'outlined')
/** The label goes onto the line, instead of above the text. */
const hasNotch = computed(() => isFloating.value && (variant.value === 'outlined' || variant.value === 'text'))
const isInvalid = computed(() => !!settings.invalid || !!error)
const hasDescription = computed(() => !error && !!(slots.description || settings.description))

const recipe = useThemeRecipe({ material: fieldMaterial, normal: fieldNormal })
/** The spinner's parts; its root is this one's `spinner`, given as its class. */
const spinnerUi = computed(() => ({
  ...forwardUi<SpinnerSlots>(settings.ui, 'spinner'),
  root: undefined,
}))
/** The ripples of the buttons that the field's users put in `buttons` and `trailing`. */
const buttonRipple = computed(() => forwardUi<RippleSlots>(settings.ui, 'buttonRipple'))
const ui = computed(() => recipe.value({
  variant: variant.value,
  surface: !!settings.surface,
  size: settings.size,
  placement: hasLabel.value ? placement.value : undefined,
  // What is in front can be of any width, and the label would have to come from the edge of the box.
  rests: isFloating.value && !(hasNotch.value && slots.leading) && controls !== 'split',
  icon: !!settings.icon,
  multiline,
  controls,
  kind,
  tags,
  pill: settings.radius === 'full',
}))
const stepClasses = computed(() => {
  return {
    steps: ui.value.steps({ class: settings.ui?.steps }),
    step: ui.value.step({ class: settings.ui?.step }),
    stepIcon: ui.value.stepIcon({ class: settings.ui?.stepIcon }),
  }
})
const radius = computed(() => {
  if (!settings.radius || variant.value === 'underlined')
    return undefined
  // Half of a tall box would be a very round one.
  const size = multiline && settings.radius === 'full'
    ? 'xl'
    : settings.radius
  return (variant.value === 'filled' && baseTheme(context.theme.value) === 'material'
    ? RADIUS_TOP_CLASS
    : RADIUS_CLASS)[size]
})

const control = computed(() => ({
  id,
  'name': settings.name,
  'required': settings.required,
  'disabled': settings.disabled,
  'readonly': settings.readonly,
  'aria-invalid': isInvalid.value ? 'true' : undefined,
  'aria-busy': settings.loading ? 'true' : undefined,
  'aria-describedby': [
    describedBy,
    hasDescription.value && `${id}-description`,
    error && `${id}-error`,
  ].filter(Boolean).join(' ') || undefined,
  'data-mz-input': '',
}))

const nested = computed<ComponentDefaults>(() => ({
  MButton: { size: 'xs', variant: 'text' },
}))

const box = useTemplateRef<HTMLElement>('box')
defineExpose({ box })

function onLabelClick(event: MouseEvent): void {
  if (kind !== 'button')
    return
  event.preventDefault()
  emit('press')
}
function onMousedown(event: MouseEvent): void {
  if (settings.disabled || (event.target as Element).closest('a, button, input, textarea, select, label, [tabindex]'))
    return
  // Focus stays, or goes where it was meant to.
  event.preventDefault()
  emit('press')
}
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[isInvalid ? 'error' : settings.color ?? 'primary'], settings.ui?.root, settings.class] })"
    :data-variant="variant"
    :data-invalid="isInvalid ? '' : undefined"
    :data-disabled="settings.disabled ? '' : undefined"
    :data-readonly="settings.readonly ? '' : undefined"
    :data-loading="settings.loading ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <label v-if="hasLabel && !isFloating" :for="id" :class="ui.label({ class: settings.ui?.label })" @click="onLabelClick">
      <slot name="label">{{ settings.label }}</slot><span v-if="settings.required" aria-hidden="true" :class="ui.required({ class: settings.ui?.required })"> *</span>
    </label>

    <div :class="ui.main({ class: settings.ui?.main })">
      <div ref="box" :class="ui.container({ class: [radius, settings.ui?.container] })" @mousedown="onMousedown" @click="emit('open', $event)">
        <!-- A legend makes a gap in the line around a fieldset, on any background. -->
        <component :is="hasNotch ? 'fieldset' : 'div'" aria-hidden="true" :class="ui.outline({ class: settings.ui?.outline })">
          <legend v-if="hasNotch" :class="ui.notch({ class: settings.ui?.notch })">
            <span :class="ui.notchLabel({ class: settings.ui?.notchLabel })"><slot name="label">{{ settings.label }}</slot>{{ settings.required ? ' *' : '' }}</span>
          </legend>
        </component>

        <slot name="start" v-bind="stepClasses" />
        <div v-if="$slots.leading || settings.icon" :class="ui.leading({ class: settings.ui?.leading })">
          <MProvider v-if="$slots.leading" local :defaults="nested">
            <slot name="leading" />
          </MProvider>
          <MIcon v-else :name="settings.icon as string" :class="ui.leadingIcon({ class: settings.ui?.leadingIcon })" />
        </div>
        <div :class="ui.content({ class: settings.ui?.content })">
          <span v-if="$slots.prefix || prefix" :class="ui.prefix({ class: settings.ui?.prefix })"><bdi><slot name="prefix">{{ prefix }}</slot></bdi></span>
          <slot :control="control" :input-class="ui.input({ class: settings.ui?.input })" :floating="isFloating" :tag-class="ui.tag({ class: settings.ui?.tag })" :placeholder-class="ui.placeholder({ class: settings.ui?.placeholder })" />
          <span v-if="$slots.suffix || suffix" :class="ui.suffix({ class: settings.ui?.suffix })"><bdi><slot name="suffix">{{ suffix }}</slot></bdi></span>
          <label v-if="isFloating" :for="id" :class="ui.label({ class: settings.ui?.label })">
            <slot name="label">{{ settings.label }}</slot><span v-if="settings.required" aria-hidden="true"> *</span>
          </label>
        </div>
        <div v-if="$slots.buttons || $slots.trailing || settings.loading || settings.trailingIcon" :class="ui.trailing({ class: settings.ui?.trailing })">
          <slot name="buttons" :button="ui.button({ class: settings.ui?.button })" :button-icon="ui.buttonIcon({ class: settings.ui?.buttonIcon })" :button-ripple="buttonRipple" />
          <Spinner v-if="settings.loading" :still="still" :class="ui.spinner({ class: settings.ui?.spinner })" :ui="spinnerUi" />
          <MProvider v-if="$slots.trailing" local :defaults="nested">
            <slot name="trailing" :button="ui.button({ class: settings.ui?.button })" :button-icon="ui.buttonIcon({ class: settings.ui?.buttonIcon })" :button-ripple="buttonRipple" />
          </MProvider>
          <MIcon v-else-if="settings.trailingIcon" :name="settings.trailingIcon" :class="ui.trailingIcon({ class: settings.ui?.trailingIcon })" />
        </div>
        <slot name="end" v-bind="stepClasses" />
      </div>

      <div v-if="error || hasDescription || counter" :class="ui.support({ class: settings.ui?.support })">
        <div v-if="error" :id="`${id}-error`" :class="ui.error({ class: settings.ui?.error })">
          <MIcon name="error" :class="ui.errorIcon({ class: settings.ui?.errorIcon })" />
          <span :class="ui.errorText({ class: settings.ui?.errorText })">{{ error }}</span>
        </div>
        <div v-else-if="hasDescription" :id="`${id}-description`" :class="ui.description({ class: settings.ui?.description })">
          <slot name="description">
            {{ settings.description }}
          </slot>
        </div>
        <div v-if="counter" :class="ui.counter({ class: settings.ui?.counter })">
          {{ counter }}
        </div>
      </div>
    </div>
  </div>
</template>
