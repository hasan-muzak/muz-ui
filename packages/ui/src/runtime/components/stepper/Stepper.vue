<script setup lang="ts" generic="T extends StepValue">
import type { SpinnerSlots } from '../../internal/spinner'
import type { RippleSlots } from '../ripple/ripple'
import type { StepData, StepPanelScope, StepperProps, StepState, StepValue } from './stepper'
import { computed, nextTick, ref, shallowRef, useId, useSlots, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
import { stepperMaterial } from './stepper.material'
import { stepperNormal } from './stepper.normal'

const _props = withDefaults(defineProps<StepperProps>(), {
  variant: 'line',
  orientation: 'horizontal',
  color: 'primary',
  size: 'md',
  mount: 'visited',
  completeLabel: 'Completed',
  errorLabel: 'Error',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** `next` was called on the last step. */
  finish: []
}>()
defineSlots<{
  /** Content of each step. Receives `step`, `index`, `next`, `previous`, `isFirst` and `isLast`. */
  panel?: (props: StepPanelScope) => unknown
  /** Replaces the text of each step. */
  label?: (props: { step: StepData, index: number, state: StepState }) => unknown
  /** Replaces what is in each circle. */
  indicator?: (props: { step: StepData, index: number, state: StepState }) => unknown
}>()
/** Value of the open step. Without one it is the first. Works without `v-model`. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MStepper')
const rippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'ripple'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(props.ui, 'spinner'))
const slots = useSlots()
const id = useId()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: stepperMaterial, normal: stepperNormal })

const valueOf = (step: StepData, index: number): StepValue => step.value ?? index
const steps = computed(() => props.steps ?? [])
const current = computed(() => Math.max(0, steps.value.findIndex((step, index) => valueOf(step, index) === model.value)))

/** How far someone has been. Going back does not undo what was done. */
const furthest = ref(current.value)
/** Panels that have been opened, by value, because steps can be added in between. */
const visited = shallowRef(new Set<StepValue>())
watch([current, steps], () => {
  furthest.value = Math.max(furthest.value, current.value)
  const step = steps.value[current.value]
  if (step && !visited.value.has(valueOf(step, current.value)))
    visited.value = new Set(visited.value).add(valueOf(step, current.value))
}, { immediate: true, flush: 'sync' })

const isDone = (step: StepData, index: number): boolean => step.complete ?? (index < furthest.value && (index !== current.value || furthest.value >= steps.value.length))
function stateOf(step: StepData, index: number): StepState {
  return step.error
    ? 'error'
    : isDone(step, index)
      ? 'complete'
      : index === current.value
        ? 'active'
        : 'upcoming'
}
/** Whether it can be opened now. */
function canOpen(step: StepData, index: number): boolean {
  return !step.disabled && (!props.linear || index <= furthest.value || steps.value.slice(furthest.value, index).every(other => other.complete))
}

const items = computed(() => steps.value.map((step, index) => {
  const state = stateOf(step, index)
  const isCurrent = index === current.value
  const isPressable = !props.readonly
  const isOpen = isCurrent
  return {
    step,
    index,
    state,
    isCurrent,
    isOpen,
    isPressable,
    isLast: index === steps.value.length - 1,
    isDisabled: !isCurrent && !canOpen(step, index),
    key: valueOf(step, index),
    description: typeof step.error === 'string'
      ? step.error
      : step.description,
    tone: TONE_CLASS[state === 'error'
      ? 'error'
      : state === 'complete'
        ? props.completeColor ?? props.color ?? 'primary'
        : props.color ?? 'primary'],
    ui: recipe.value({
      variant: props.variant,
      orientation: props.orientation,
      stacked: !!props.stacked,
      size: props.size,
      state,
      current: isCurrent,
      pressable: isPressable,
      disabled: !!step.disabled,
      many: steps.value.length > 2,
    }),
  }
}))
const ui = computed(() => recipe.value({
  variant: props.variant,
  orientation: props.orientation,
  stacked: !!props.stacked,
  size: props.size,
}))

const isVertical = computed(() => props.orientation === 'vertical')
/** The panels are between the steps. */
const isFolding = computed(() => isVertical.value && props.variant === 'line')
const hasPanels = computed(() => !!slots.panel || steps.value.some(step => step.content !== undefined))
const isMounted = (item: { key: StepValue, isCurrent: boolean }): boolean => props.mount === 'all' || item.isCurrent || (props.mount !== 'active' && visited.value.has(item.key))

function open(index: number): void {
  const step = steps.value[index]
  if (step)
    model.value = valueOf(step, index) as T
}
function onPress(item: { step: StepData, index: number }): void {
  if (canOpen(item.step, item.index))
    open(item.index)
}
/** The nearest one that can be opened. */
function move(by: 1 | -1): void {
  let index = current.value + by
  while (steps.value[index]?.disabled)
    index += by
  if (index >= steps.value.length) {
    furthest.value = steps.value.length
    emit('finish')
  }
  else {
    open(index)
  }
}
const next = (): void => move(1)
const previous = (): void => move(-1)

defineExpose({
  next,
  previous,
  /** Back to the first step, with none done. */
  reset() {
    open(0)
    nextTick(() => {
      furthest.value = current.value
      visited.value = new Set(steps.value[current.value]
        ? [
            valueOf(steps.value[current.value]!, current.value),
          ]
        : [])
    })
  },
})

// The button that was pressed is in a panel that closes. Focus goes to the new one, or it would be lost.
const root = useTemplateRef<HTMLElement>('root')
watch(current, () => {
  const panel = document.activeElement?.closest('[data-mz-step-panel]')
  if (!panel || !root.value?.contains(panel))
    return
  nextTick(() => document.getElementById(`${id}-panel-${current.value}`)?.focus())
})

function scope(item: { step: StepData, index: number, isLast: boolean }): StepPanelScope {
  return {
    step: item.step,
    index: item.index,
    next,
    previous,
    isFirst: item.index === 0,
    isLast: item.isLast,
  }
}
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :data-variant="props.variant"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :disable-animation="props.disableAnimation">
      <div :class="ui.layout({ class: [isVertical && !isFolding && hasPanels ? 'grid gap-6 @lg:grid-cols-[minmax(10rem,1fr)_minmax(0,3fr)]' : 'contents', props.ui?.layout] })">
        <ol role="list" :class="ui.list({ class: props.ui?.list })">
          <li v-for="item in items" :key="item.key" :class="item.ui.item({ class: [item.tone, props.ui?.item] })" :data-state="item.state">
            <component
              :is="item.isPressable ? 'button' : 'div'"
              :id="`${id}-step-${item.index}`"
              :type="item.isPressable ? 'button' : undefined"
              :disabled="item.isPressable && item.isDisabled ? true : undefined"
              :aria-current="item.isCurrent ? 'step' : undefined"
              :aria-expanded="isFolding && hasPanels && item.isPressable ? item.isOpen : undefined"
              :class="item.ui.step({ class: [props.variant === 'tonal' && props.radius && RADIUS_CLASS[props.radius], props.ui?.step] })"
              @click="item.isPressable && onPress(item)"
            >
              <MRipple v-if="item.isPressable && !item.isDisabled && !item.isCurrent" :ui="rippleUi" />
              <span :class="item.ui.indicator({ class: [props.variant !== 'tonal' && props.radius && RADIUS_CLASS[props.radius], props.ui?.indicator] })">
                <slot name="indicator" :step="item.step" :index="item.index" :state="item.state">
                  <Spinner v-if="item.step.loading" :still="animationDisabled" :ui="spinnerUi" />
                  <MIcon v-else-if="item.state === 'error'" name="priority_high" :class="item.ui.indicatorIcon({ class: props.ui?.indicatorIcon })" />
                  <MIcon v-else-if="item.state === 'complete'" name="check" :class="item.ui.indicatorIcon({ class: props.ui?.indicatorIcon })" />
                  <MIcon v-else-if="item.step.icon" :name="item.step.icon" :class="item.ui.indicatorIcon({ class: props.ui?.indicatorIcon })" />
                  <span v-else aria-hidden="true" :class="item.ui.number({ class: props.ui?.number })">{{ item.index + 1 }}</span>
                </slot>
              </span>
              <span :class="item.ui.text({ class: props.ui?.text })">
                <span :class="item.ui.label({ class: props.ui?.label })"><slot name="label" :step="item.step" :index="item.index" :state="item.state">{{ item.step.label }}</slot></span>
                <span v-if="item.description" :class="item.ui.description({ class: props.ui?.description })">{{ item.description }}</span>
                <span v-if="item.state === 'complete' || item.state === 'error'" class="sr-only">, {{ item.state === 'error' ? props.errorLabel : props.completeLabel }}</span>
              </span>
              <!-- It points to the panel beside it. -->
              <span v-if="item.isCurrent && isVertical && !isFolding" aria-hidden="true" :class="item.ui.connector({ class: props.ui?.connector })">
                <MIcon name="chevron_right" :class="item.ui.connectorIcon({ class: props.ui?.connectorIcon })" />
              </span>
            </component>

            <span v-if="!item.isLast && props.variant === 'line'" aria-hidden="true" :class="item.ui.connector({ class: props.ui?.connector })">
              <span :class="item.ui.progress({ class: props.ui?.progress })" />
            </span>
            <span v-else-if="!item.isLast && props.variant === 'arrow' && !isVertical" aria-hidden="true" :class="item.ui.connector({ class: props.ui?.connector })">
              <MIcon name="chevron_right" :class="item.ui.connectorIcon({ class: props.ui?.connectorIcon })" />
            </span>

            <div
              v-if="isFolding && hasPanels"
              :class="item.ui.collapse({ class: [item.isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]', props.ui?.collapse] })"
              :inert="!item.isOpen"
            >
              <div :class="item.ui.clip({ class: props.ui?.clip })">
                <div
                  v-if="isMounted(item)"
                  :id="`${id}-panel-${item.index}`"
                  role="group"
                  tabindex="-1"
                  data-mz-step-panel
                  :aria-labelledby="`${id}-step-${item.index}`"
                  :class="item.ui.panel({ class: ['pt-3', props.ui?.panel] })"
                >
                  <slot name="panel" v-bind="scope(item)">
                    {{ item.step.content }}
                  </slot>
                </div>
              </div>
            </div>
          </li>
        </ol>

        <div v-if="!isFolding && hasPanels" :class="ui.panels({ class: props.ui?.panels })">
          <template v-for="item in items" :key="item.key">
            <div
              v-if="isMounted(item)"
              v-show="item.isOpen"
              :id="`${id}-panel-${item.index}`"
              role="group"
              tabindex="-1"
              data-mz-step-panel
              :aria-labelledby="`${id}-step-${item.index}`"
              :class="item.ui.panel({ class: ['animate-fade-in', !isVertical && 'pt-6', props.ui?.panel] })"
            >
              <slot name="panel" v-bind="scope(item)">
                {{ item.step.content }}
              </slot>
            </div>
          </template>
        </div>
      </div>
    </MProvider>
  </div>
</template>
