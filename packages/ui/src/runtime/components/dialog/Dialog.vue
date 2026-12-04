<script setup lang="ts">
import type { ComponentDefaults } from '../../config'
import type { DialogCloseEvent, DialogCloseReason, DialogProps } from './dialog'
import { useIntersectionObserver } from '@vueuse/core'
import { DialogContent, DialogDescription, DialogOverlay, DialogRoot, DialogTitle, DialogTrigger, injectDialogRootContext } from 'reka-ui'
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MRipple from '../ripple/Ripple.vue'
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

const recipe = useThemeRecipe({ material: dialogMaterial, normal: dialogNormal })
const ui = computed(() => recipe.value({
  size: props.size,
  position: props.position,
  fullscreen: props.fullscreen,
  animated: !animationDisabled.value,
}))

const ACTION_DEFAULTS: ComponentDefaults = {
  MButton: { variant: 'text' },
}

/** In the page: open, or still animating out. A closed dialog leaves nothing in `<body>`. */
const present = ref(open.value)
watch(open, (isOpen) => {
  if (isOpen)
    present.value = true
})
function onAfterLeave(): void {
  if (open.value || !present.value)
    return
  present.value = false
  emit('closed')
}

function close(reason: DialogCloseReason): void {
  const request: DialogCloseEvent = new CustomEvent('close', {
    cancelable: true,
    detail: { reason },
  })
  emit('close', request)
  if (!request.defaultPrevented)
    open.value = false
}
const closeFromSlot = (): void => close('action')

// Reka reports only that the dialog should close; what caused it comes just before.
let dismissedBy: DialogCloseReason = 'escape'
function onDismiss(event: Event, reason: DialogCloseReason): void {
  dismissedBy = reason
  if (!props.dismissible)
    event.preventDefault()
}
function onOpenChange(isOpen: boolean): void {
  isOpen
    ? open.value = true
    : close(dismissedBy)
}

// When a dialog closes together with the one it is in, focus belongs to what
// opened the outer one, not to an element that is about to disappear with it.
const outer = injectDialogRootContext(null)
function onCloseAutoFocus(event: Event): void {
  if (outer && !outer.open.value)
    event.preventDefault()
}

const body = useTemplateRef<HTMLElement>('body')
const start = useTemplateRef<HTMLElement>('start')
const end = useTemplateRef<HTMLElement>('end')
const hiddenAbove = ref(false)
const hiddenBelow = ref(false)
useIntersectionObserver(start, ([entry]) => {
  hiddenAbove.value = !entry!.isIntersecting
}, { root: body })
useIntersectionObserver(end, ([entry]) => {
  hiddenBelow.value = !entry!.isIntersecting
}, { root: body })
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
          props.fullscreen !== true && props.radius && RADIUS_CLASS[props.radius],
          props.ui?.root,
          props.class,
        ] })"
        @escape-key-down="onDismiss($event, 'escape')"
        @pointer-down-outside="onDismiss($event, 'outside')"
        @close-auto-focus="onCloseAutoFocus"
        @after-leave="onAfterLeave"
      >
        <div :class="ui.inner({ class: props.ui?.inner })">
          <div
            v-if="$slots.title || props.title || $slots.description || props.description || $slots.icon || props.icon"
            :class="ui.header({
              hasIcon: !!($slots.icon || props.icon),
              hasClose: props.closable ?? !$slots.actions,
              class: props.ui?.header,
            })"
            :data-divided="hiddenAbove ? '' : undefined"
          >
            <div v-if="$slots.icon || props.icon" :class="ui.icon({ class: props.ui?.icon })">
              <slot name="icon">
                <MIcon :name="props.icon!" />
              </slot>
            </div>
            <div :class="ui.text({ class: props.ui?.text })">
              <DialogTitle v-if="$slots.title || props.title" :class="ui.title({ class: props.ui?.title })">
                <slot name="title">
                  {{ props.title }}
                </slot>
              </DialogTitle>
              <DialogDescription v-if="$slots.description || props.description" as="div" :class="ui.description({ class: props.ui?.description })">
                <slot name="description">
                  {{ props.description }}
                </slot>
              </DialogDescription>
            </div>
          </div>

          <div v-if="$slots.default" ref="body" :class="ui.body({ class: props.ui?.body })">
            <div ref="start" class="-mb-px h-px" />
            <slot :close="closeFromSlot" />
            <div ref="end" class="-mt-px h-px" />
          </div>

          <div
            v-if="$slots.actions"
            :class="ui.actions({ class: props.ui?.actions })"
            :data-divided="hiddenBelow ? '' : undefined"
          >
            <MProvider local :defaults="ACTION_DEFAULTS">
              <slot name="actions" :close="closeFromSlot" />
            </MProvider>
          </div>
        </div>

        <!-- Last, so that opening focuses the first field or action rather than this. -->
        <button
          v-if="props.closable ?? !$slots.actions"
          type="button"
          :aria-label="props.closeLabel"
          :class="ui.close({ class: props.ui?.close })"
          @click="close('button')"
        >
          <MRipple />
          <MIcon name="close" class="relative" />
        </button>
      </DialogContent>
    </Portal>
  </DialogRoot>
</template>
