<script setup lang="ts">
import type { DrawerOpenChangeDetails, DrawerOpenChangeReason } from 'reka-ui'
import type { DrawerCloseEvent, DrawerCloseReason, DrawerProps, DrawerSide } from './drawer'
import { DrawerContent, DrawerDescription, DrawerHandle, DrawerOverlay, DrawerRoot, DrawerTitle, DrawerTrigger } from 'reka-ui'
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
import { drawerMaterial } from './drawer.material'
import { drawerNormal } from './drawer.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DrawerProps>(), {
  color: 'primary',
  side: 'right',
  size: 'md',
  modal: true,
  dismissible: true,
  handle: undefined,
  closable: undefined,
  closeLabel: 'Close',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to close the drawer. `event.detail.reason` says how; call `event.preventDefault()` to keep it open. */
  close: [event: DrawerCloseEvent]
  /** The drawer has finished its exit animation and left the page. */
  closed: []
}>()
defineSlots<{
  /** Content between the header and the actions. It scrolls when it does not fit. Receives `close`. */
  default?: (props: { close: () => void }) => unknown
  /** A button that opens the drawer, so no state is needed. It stays where the drawer is written. */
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
/** Whether the drawer is shown. Works without `v-model` too, with the `trigger` slot. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MDrawer')
const { animationDisabled } = useMotionSetting(props)

const side = computed<DrawerSide>(() => props.side ?? 'right')
const { present, opener, stacked, covered, popups, onAfterLeave, onCloseAutoFocus, close } = useOverlay<DrawerCloseReason>(open, {
  kind: 'drawer',
  onClose: event => emit('close', event),
  onClosed: () => emit('closed'),
  covers: () => props.modal ?? true,
})

const recipe = useThemeRecipe({ material: drawerMaterial, normal: drawerNormal })
const ui = computed(() => recipe.value({
  side: side.value,
  size: props.size,
  inset: props.inset ?? false,
  covered: covered.value,
  animated: !animationDisabled.value,
}))

const SWIPE = {
  left: 'left',
  right: 'right',
  top: 'up',
  bottom: 'down',
} as const
/** No corners and no line along the edges of the screen, whatever the props say. */
const EDGE_CLASS: Record<DrawerSide, string> = {
  left: 'rounded-l-none border-y-0 border-l-0',
  right: 'rounded-r-none border-y-0 border-r-0',
  top: 'rounded-t-none border-t-0',
  bottom: 'rounded-b-none border-b-0',
}
const REASONS: Partial<Record<DrawerOpenChangeReason, DrawerCloseReason>> = {
  'escape-key': 'escape',
  'outside-press': 'outside',
  'swipe': 'swipe',
  'trigger-press': 'trigger',
}

function onOpenChange(isOpen: boolean, details: DrawerOpenChangeDetails): void {
  if (isOpen)
    open.value = true
  else if (!close(REASONS[details.reason!] ?? 'action'))
    details.cancel()
}
function onEscape(event: Event): void {
  if (!props.dismissible)
    event.preventDefault()
}
/** Beside a non-modal drawer the page is in use, so a press there does not mean "close". Nor does one that closes a popover. */
function onOutside(event: Event): void {
  if (!props.dismissible || !props.modal || popups.value > 0)
    event.preventDefault()
}

/**
 * Reka lets a mouse drag the drawer by any part of it, which makes text in it
 * impossible to select. A finger may drag anywhere, a mouse only by the handle.
 */
function onPointerDown(event: PointerEvent): void {
  (event.currentTarget as HTMLElement).toggleAttribute('data-reka-swipe-ignore', event.pointerType !== 'touch')
}
</script>

<template>
  <DrawerRoot :open="open" :modal="props.modal" :swipe-direction="SWIPE[side]" @update:open="onOpenChange">
    <DrawerTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DrawerTrigger>

    <Portal v-if="present" :animation-disabled="animationDisabled">
      <DrawerOverlay force-render :class="ui.overlay({ class: props.ui?.overlay })" />
      <!-- Reka points at a description by default; without one the reference would lead nowhere. -->
      <DrawerContent
        v-bind="{ ...(!$slots.description && !props.description && { 'aria-describedby': undefined }), ...$attrs }"
        :class="ui.root({ class: [
          TONE_CLASS[props.color ?? 'primary'],
          props.radius && RADIUS_CLASS[props.radius],
          surfaceClass(props),
          !props.inset && EDGE_CLASS[side],
          props.ui?.root,
          props.class,
        ] })"
        :data-side="side"
        :data-stacked="stacked > 0 ? '' : undefined"
        :style="{ '--mz-stacked': stacked }"
        :data-reka-swipe-ignore="props.dismissible ? undefined : ''"
        :final-focus="opener ?? true"
        @escape-key-down="onEscape"
        @pointer-down-outside="onOutside"
        @focus-outside="onOutside"
        @close-auto-focus="onCloseAutoFocus"
        @after-leave="onAfterLeave"
      >
        <DrawerHandle
          v-if="props.handle ?? (props.dismissible && side === 'bottom')"
          :class="ui.handle({ class: props.ui?.handle })"
        />
        <div :class="ui.content({ class: props.ui?.content })" @pointerdown.capture="onPointerDown">
          <OverlayPanel
            :recipe="ui"
            :ui="props.ui"
            :title="props.title"
            :description="props.description"
            :icon="props.icon"
            :closable="props.closable ?? !$slots.actions"
            :close-label="props.closeLabel"
            :title-as="DrawerTitle"
            :description-as="DrawerDescription"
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
        </div>
      </DrawerContent>
    </Portal>
  </DrawerRoot>
</template>
