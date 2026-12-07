<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import type { SnackbarEntry, SnackbarOptions } from './queue'
import type { SnackbarCloseReason, SnackbarHostProps, SnackbarProps, SnackbarSlots } from './snackbar'
import { useDocumentVisibility, useMounted } from '@vueuse/core'
import { ToastProvider, ToastRoot, ToastViewport } from 'reka-ui'
import { computed, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useSnackbar } from '../../composables/useSnackbar'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { markFocusReturn } from '../../internal/focusReturn'
import Portal from '../../internal/Portal.vue'
import { useDirection } from '../../internal/useDirection'
import { forwardUi, mergeUi } from '../../utils/ui'
import { storeOf } from './queue'
import { snackbarHostMaterial } from './snackbar.material'
import { snackbarHostNormal } from './snackbar.normal'
import MSnackbar from './Snackbar.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SnackbarHostProps>(), {
  position: 'bottom',
  max: 3,
  duration: 5000,
  label: 'Notifications',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the whole snackbar. */
  default?: (props: { snackbar: SnackbarOptions, close: () => void }) => unknown
  /** Replaces the title of each. */
  title?: (props: { snackbar: SnackbarOptions, close: () => void }) => unknown
  /** Replaces the description of each. */
  description?: (props: { snackbar: SnackbarOptions, close: () => void }) => unknown
  /** Replaces the icon of each. */
  icon?: (props: { snackbar: SnackbarOptions, close: () => void }) => unknown
  /** Replaces the actions of each. */
  actions?: (props: { snackbar: SnackbarOptions, close: () => void }) => unknown
}>()

const props = useDefaults(_props, 'MSnackbarHost')
const { animationDisabled } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: snackbarHostMaterial, normal: snackbarHostNormal })
const ui = computed(() => recipe.value({
  position: props.position,
  animated: !animationDisabled.value,
}))

// Reka does the timers (which stop under the pointer, with focus inside and in a
// window without focus), swipes, F8 and what is read out. Who is shown is ours.
const appQueue = props.queue ?? useSnackbar()
const store = computed(() => storeOf(props.queue ?? appQueue))

const id = Symbol('host')
const isMounted = useMounted()
watch([store, isMounted], ([{ hosts }, isMounted], _, onCleanup) => {
  if (!isMounted)
    return
  hosts.value = [...hosts.value, id]
  onCleanup(() => {
    hosts.value = hosts.value.filter(other => other !== id)
  })
})
const isActive = computed(() => store.value.hosts.value.at(-1) === id)
watch([
  isActive,
  () => store.value.entries.value,
  () => props.max,
], () => {
  if (isActive.value)
    store.value.admit(Math.max(1, props.max ?? 3))
}, { flush: 'sync' })
const shown = computed(() => isActive.value
  ? store.value.entries.value.filter(entry => entry.state !== 'waiting')
  : [])

/** In the page. One that was closed before it got there has no exit to wait for. */
const present = new Set<number>()
function onGone(key: number): void {
  present.delete(key)
  store.value.remove(key)
}
watch(shown, (entries) => {
  for (const entry of entries) {
    if (entry.state === 'closing' && !present.has(entry.key))
      store.value.remove(entry.key)
  }
}, { flush: 'post' })

const visibility = useDocumentVisibility()
function durationOf({ options, revision }: SnackbarEntry): number {
  // Nobody reads it in a tab in the background. Its time starts when the tab is back.
  if (options.loading || options.duration === false || visibility.value === 'hidden')
    return 0
  const duration = options.duration ?? (props.duration ?? 5000) * (options.action ? 2 : 1)
  // Reka starts again when the duration changes, and timers ignore half a millisecond.
  return duration && duration + revision % 2 / 2
}

// Focus goes back to where it was before someone pressed something in here.
const root = useTemplateRef<ComponentPublicInstance>('root')
let cameFrom: HTMLElement | undefined
function onFocusin(event: FocusEvent): void {
  const from = event.relatedTarget
  if (from instanceof HTMLElement && !root.value?.$el.contains(from))
    cameFrom = from
}
function giveFocusBack(key: number): void {
  if (!document.activeElement?.closest(`[data-mz-snackbar="${key}"]`))
    return
  markFocusReturn()
  const list = root.value?.$el as HTMLElement | undefined
  const target = cameFrom?.isConnected
    ? cameFrom
    : list
  target?.focus({ preventScroll: true })
}
function close(key: number, reason: SnackbarCloseReason): void {
  giveFocusBack(key)
  store.value.close(key, reason)
}

/** Reka says why before it says that. Nothing said: the time was up. */
const dismissed = new Set<number>()
function onOpenChange(key: number): void {
  close(key, dismissed.delete(key)
    ? 'dismiss'
    : 'timeout')
}

const direction = useDirection()
const swipe = computed(() => {
  const [edge, side] = (props.position ?? 'bottom').split('-')
  if (!side) {
    return edge === 'top'
      ? 'up'
      : 'down'
  }
  return (side === 'start') === (direction.value === 'ltr')
    ? 'left'
    : 'right'
})

/** The props of the bar itself. */
const snackbarUi = computed(() => forwardUi<SnackbarSlots>(props.ui, 'snackbar'))
/** The host's `snackbar*` parts first, then the snackbar's own `ui`, which wins. */
function barOf({ options: { id, duration, onClose, data, ...bar } }: SnackbarEntry): SnackbarProps {
  return {
    ...bar,
    ui: mergeUi(snackbarUi.value, bar.ui),
  }
}
</script>

<template>
  <Portal v-if="shown.length" :animation-disabled="animationDisabled">
    <!-- A modal dialog hides the rest of the page from screen readers, except what has `aria-live`. -->
    <div aria-live="off" :class="ui.live({ class: props.ui?.live })">
      <ToastProvider :swipe-direction="swipe">
        <ToastRoot
          v-for="entry in shown"
          :key="entry.key"
          :toast="{ id: entry.id, open: entry.state === 'open', updateKey: entry.revision, duration: durationOf(entry), type: entry.options.color === 'error' ? 'foreground' : 'background' }"
          :class="ui.item({ class: props.ui?.item })"
          :data-mz-snackbar="entry.key"
          @update:open="onOpenChange(entry.key)"
          @escape-key-down="dismissed.add(entry.key)"
          @swipe-end="dismissed.add(entry.key)"
        >
          <div :class="ui.swipe({ class: props.ui?.swipe })" @vue:mounted="present.add(entry.key)" @vue:unmounted="onGone(entry.key)">
            <slot :snackbar="entry.options" :close="() => close(entry.key, 'close')">
              <MSnackbar v-bind="barOf(entry)" :ui="barOf(entry).ui" @close="close(entry.key, $event)">
                <template v-if="$slots.title" #default>
                  <slot name="title" :snackbar="entry.options" :close="() => close(entry.key, 'close')" />
                </template>
                <template v-if="$slots.description" #description>
                  <slot name="description" :snackbar="entry.options" :close="() => close(entry.key, 'close')" />
                </template>
                <template v-if="$slots.icon" #icon>
                  <slot name="icon" :snackbar="entry.options" :close="() => close(entry.key, 'close')" />
                </template>
                <template v-if="$slots.actions" #actions>
                  <slot name="actions" :snackbar="entry.options" :close="() => close(entry.key, 'close')" />
                </template>
              </MSnackbar>
            </slot>
          </div>
        </ToastRoot>
        <ToastViewport
          v-bind="$attrs"
          ref="root"
          :label="`${props.label} ({hotkey})`"
          :class="ui.root({ class: [props.ui?.root, props.class] })"
          :data-position="props.position"
          @focusin="onFocusin"
        />
      </ToastProvider>
    </div>
  </Portal>
</template>
