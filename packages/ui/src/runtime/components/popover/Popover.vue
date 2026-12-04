<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import type { PopoverCloseEvent, PopoverCloseReason, PopoverProps } from './popover'
import { PopoverArrow, PopoverContent, PopoverRoot, PopoverTrigger } from 'reka-ui'
import { computed, h, useAttrs, useId, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import OverlayPanel from '../../internal/OverlayPanel.vue'
import Portal from '../../internal/Portal.vue'
import { useOverlay } from '../../internal/useOverlay'
import { RADIUS_CLASS } from '../../utils/radius'
import { arrowClass, surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { popoverMaterial } from './popover.material'
import { popoverNormal } from './popover.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PopoverProps>(), {
  color: 'primary',
  side: 'bottom',
  align: 'center',
  offset: 6,
  size: 'auto',
  dismissible: true,
  closeLabel: 'Close',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to close the popover. `event.detail.reason` says how; call `event.preventDefault()` to keep it open. */
  close: [event: PopoverCloseEvent]
  /** The popover has finished its exit animation and left the page. */
  closed: []
}>()
defineSlots<{
  /** Content between the header and the actions. It scrolls when it does not fit. Receives `close`. */
  default?: (props: { close: () => void }) => unknown
  /** The button that opens and closes the popover. Receives `open`. */
  trigger?: (props: { open: boolean }) => unknown
  /** Replaces the title text. */
  title?: () => unknown
  /** Replaces the description text. */
  description?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
  /** Buttons at the bottom, `text` by default. Receives `close`. */
  actions?: (props: { close: () => void }) => unknown
}>()
/** Whether the popover is shown. Works without `v-model` too, with the `trigger` slot. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MPopover')
const attrs = useAttrs()
const slots = useSlots()
const { animationDisabled } = useMotionSetting(props)

const { present, opener, onAfterLeave, onCloseAutoFocus, close } = useOverlay<PopoverCloseReason>(open, {
  kind: 'popover',
  onClose: event => emit('close', event),
  onClosed: () => emit('closed'),
})

const recipe = useThemeRecipe({ material: popoverMaterial, normal: popoverNormal })
const ui = computed(() => recipe.value({
  size: props.size,
  hasArrow: props.arrow ?? false,
  animated: !animationDisabled.value,
}))

// Reka's popover has no title or description of its own.
const id = useId()
const Title: FunctionalComponent = (_, { slots }) => h('h2', { id: `${id}-title` }, slots.default?.())
const Description: FunctionalComponent = (_, { slots }) => h('div', { id: `${id}-description` }, slots.default?.())
/** Reka names a popover after its trigger and lets nothing but its own child override that. */
function labels(): Record<string, unknown> {
  const result: Record<string, unknown> = {
    'aria-describedby': attrs['aria-describedby'] ?? ((slots.description || props.description)
      ? `${id}-description`
      : undefined),
  }
  if (slots.title || props.title)
    result['aria-labelledby'] = `${id}-title`
  else if (attrs['aria-label'] || attrs['aria-labelledby'])
    result['aria-labelledby'] = attrs['aria-labelledby']
  return result
}

// Reka reports only that the popover should close; what caused it comes just before.
let dismissedBy: PopoverCloseReason = 'escape'
function onDismiss(event: Event, reason: PopoverCloseReason): void {
  dismissedBy = reason
  // A press on the button that opened it is followed by that button's click,
  // which would open the popover again.
  if (!props.dismissible || (reason === 'outside' && opener.value?.contains(event.target as Node)))
    event.preventDefault()
}
function onTriggerClick(): void {
  dismissedBy = 'trigger'
}
function onOpenChange(isOpen: boolean): void {
  isOpen
    ? open.value = true
    : close(dismissedBy)
}

/** Reka gives focus back to the trigger. Without one it goes to what had it, unless it has moved on. */
function onCloseFocus(event: Event): void {
  onCloseAutoFocus(event)
  if (event.defaultPrevented || slots.trigger)
    return
  event.preventDefault()
  const active = document.activeElement
  if (!active || active === document.body || (event.target as Element).contains(active))
    opener.value?.focus({ preventScroll: true })
}
</script>

<template>
  <PopoverRoot :open="open" :modal="props.modal" @update:open="onOpenChange">
    <PopoverTrigger v-if="$slots.trigger" as-child @click.capture="onTriggerClick">
      <slot name="trigger" :open="open" />
    </PopoverTrigger>

    <Portal v-if="present" :animation-disabled="animationDisabled">
      <PopoverContent
        v-bind="$attrs"
        as-child
        :side="props.side"
        :align="props.align"
        :side-offset="props.offset"
        :reference="(props.anchor as Element | null) ?? undefined"
        :collision-padding="8"
        :arrow-padding="12"
        @escape-key-down="onDismiss($event, 'escape')"
        @pointer-down-outside="onDismiss($event, 'outside')"
        @focus-outside="onDismiss($event, 'outside')"
        @close-auto-focus="onCloseFocus"
        @after-leave="onAfterLeave"
      >
        <div
          v-bind="labels()"
          :class="ui.root({ class: [
            TONE_CLASS[props.color ?? 'primary'],
            props.radius && RADIUS_CLASS[props.radius],
            surfaceClass(props),
            props.ui?.root,
            props.class,
          ] })"
        >
          <OverlayPanel
            :recipe="ui"
            :ui="props.ui"
            :title="props.title"
            :description="props.description"
            :icon="props.icon"
            :closable="props.closable"
            :close-label="props.closeLabel"
            :title-as="Title"
            :description-as="Description"
            @close="close"
          >
            <template v-if="$slots.icon" #icon>
              <slot name="icon" />
            </template>
            <template v-if="$slots.title" #title>
              <slot name="title" />
            </template>
            <template v-if="$slots.description" #description>
              <slot name="description" />
            </template>
            <template v-if="$slots.default" #default="scope">
              <slot :close="scope.close" />
            </template>
            <template v-if="$slots.actions" #actions="scope">
              <slot name="actions" :close="scope.close" />
            </template>
          </OverlayPanel>
          <PopoverArrow v-if="props.arrow" :width="12" :height="6" :class="ui.arrow({ class: [arrowClass(props), props.ui?.arrow] })">
            <path d="M0 0L6 6L12 0" stroke="none" />
            <path d="M0 0L6 6L12 0" fill="none" />
          </PopoverArrow>
        </div>
      </PopoverContent>
    </Portal>
  </PopoverRoot>
</template>
