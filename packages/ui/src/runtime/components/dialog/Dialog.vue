<script setup lang="ts">
import type { DialogCloseEvent, DialogCloseReason, DialogProps } from './dialog'
import { DialogContent, DialogDescription, DialogOverlay, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import OverlayPanel from '../../internal/OverlayPanel.vue'
import Portal from '../../internal/Portal.vue'
import { useOverlay } from '../../internal/useOverlay'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { TONE_CLASS } from '../../utils/tone'
import { dialogMaterial } from './dialog.material'
import { dialogNormal } from './dialog.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DialogProps>(), {
  color: 'primary',
  size: 'md',
  position: 'center',
  dismissible: true,
  closable: undefined,
  closeLabel: 'Close',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to close the dialog. `event.detail.reason` says how; call `event.preventDefault()` to keep it open. */
  close: [event: DialogCloseEvent]
  /** The dialog has finished its exit animation and left the page. */
  closed: []
}>()
defineSlots<{
  /** Content between the header and the actions. It scrolls when it does not fit. Receives `close`. */
  default?: (props: { close: () => void }) => unknown
  /** A button that opens the dialog, so no state is needed. It stays where the dialog is written. */
  trigger?: () => unknown
  /** Replaces the title text. */
  title?: () => unknown
  /** Replaces the description text. */
  description?: () => unknown
  /** Replaces the icon. */
  icon?: () => unknown
  /** Buttons at the bottom, `text` by default. Receives `close`. */
  actions?: (props: { close: () => void }) => unknown
}>()
/** Whether the dialog is shown. Works without `v-model` too, with the `trigger` slot. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MDialog')
const { animationDisabled } = useMotionSetting(props)

const { present, covered, popups, onAfterLeave, onCloseAutoFocus, close } = useOverlay<DialogCloseReason>(open, {
  kind: 'dialog',
  onClose: event => emit('close', event),
  onClosed: () => emit('closed'),
})

const recipe = useThemeRecipe({ material: dialogMaterial, normal: dialogNormal })
const ui = computed(() => recipe.value({
  size: props.size,
  position: props.position,
  fullscreen: props.fullscreen,
  covered: covered.value,
  animated: !animationDisabled.value,
}))

// Reka reports only that the dialog should close; what caused it comes just before.
let dismissedBy: DialogCloseReason = 'escape'
function onDismiss(event: Event, reason: DialogCloseReason): void {
  dismissedBy = reason
  // A press that closes a popover in the dialog does not close the dialog too.
  if (!props.dismissible || (reason === 'outside' && popups.value > 0))
    event.preventDefault()
}
function onOpenChange(isOpen: boolean): void {
  isOpen
    ? open.value = true
    : close(dismissedBy)
}
</script>

<template>
  <DialogRoot :open="open" @update:open="onOpenChange">
    <DialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <Portal v-if="present" :animation-disabled="animationDisabled">
      <DialogOverlay :class="ui.overlay({ class: props.ui?.overlay })" />
      <!-- Reka points at a description by default; without one the reference would lead nowhere. -->
      <DialogContent
        v-bind="{ ...(!$slots.description && !props.description && { 'aria-describedby': undefined }), ...$attrs }"
        :class="ui.root({ class: [
          TONE_CLASS[props.color ?? 'primary'],
          props.fullscreen !== true && [props.radius && RADIUS_CLASS[props.radius], surfaceClass(props)],
          props.ui?.root,
          props.class,
        ] })"
        @escape-key-down="onDismiss($event, 'escape')"
        @pointer-down-outside="onDismiss($event, 'outside')"
        @close-auto-focus="onCloseAutoFocus"
        @after-leave="onAfterLeave"
      >
        <OverlayPanel
          :recipe="ui"
          :ui="props.ui"
          :title="props.title"
          :description="props.description"
          :icon="props.icon"
          :closable="props.closable ?? !$slots.actions"
          :close-label="props.closeLabel"
          :title-as="DialogTitle"
          :description-as="DialogDescription"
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
      </DialogContent>
    </Portal>
  </DialogRoot>
</template>
