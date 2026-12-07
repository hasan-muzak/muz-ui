<script setup lang="ts">
import type { RippleProps } from './ripple'
import { useEventListener, useParentElement, usePreferredReducedMotion } from '@vueuse/core'
import { computed, onScopeDispose, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { tv } from '../../utils/tv'

/**
 * State layer for an interactive control. Place it as a direct child of a
 * `position: relative` element; it reacts to that parent.
 *
 * Hover (both modes) and the whole `sweep` mode are pure CSS through the
 * `host-*` variants. Only the `wave` press animation needs script, because it
 * starts at the pointer position.
 */
const _props = withDefaults(defineProps<RippleProps>(), { disableAnimation: undefined })
const props = useDefaults(_props, 'MRipple')
const context = useMuzContext()
const mode = computed(() => props.mode ?? context.ripple.value)
const { animationDisabled, motionAttr } = useMotionSetting(props)
/** Without animation both modes become the same plain state layer. */
const look = computed(() => animationDisabled.value
  ? 'still'
  : mode.value)

/** The same in both themes: a state layer is Material's, and Normal draws it the same way. */
const recipe = tv({
  slots: {
    root: 'pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] before:absolute before:inset-0 before:bg-current forced-colors:hidden',
    wave: 'absolute top-0 left-0 rounded-full bg-[radial-gradient(closest-side,currentColor_max(calc(100%-70px),65%),transparent_100%)] opacity-0 transition-opacity motion-375 ease-linear data-pressed:opacity-pressed data-pressed:motion-105',
  },
  variants: {
    look: {
      still: { root: 'before:opacity-0 host-hover:before:opacity-hover host-active:before:opacity-pressed' },
      wave: { root: 'before:opacity-0 before:transition-opacity before:motion-75 before:ease-linear host-hover:before:opacity-hover' },
      sweep: { root: 'before:origin-left before:scale-x-0 before:opacity-hover before:transition-transform before:motion-300 before:ease-emphasized rtl:before:origin-right host-hover:before:scale-x-100 host-focus-visible:before:scale-x-100 host-active:before:opacity-pressed' },
    },
  },
})
const ui = computed(() => recipe({ look: look.value as 'still' | 'wave' | 'sweep' }))

const parent = useParentElement()
/** The parent, or the input it belongs to when that covers more than the parent. */
const host = computed(() => parent.value?.closest('[data-mz-control]')?.parentElement?.querySelector<HTMLElement>(':scope > input[data-mz-host]') ?? parent.value)
const wave = useTemplateRef<HTMLElement>('wave')
const reducedMotion = usePreferredReducedMotion()
const pressed = ref(false)

// Timings follow Material's ripple.
const GROW_MS = 450
const MINIMUM_PRESS_MS = 225
const TOUCH_DELAY_MS = 150

type Phase = 'idle' | 'touch-delay' | 'holding' | 'waiting-for-click'
let phase: Phase = 'idle'
let startEvent: PointerEvent | undefined
let grow: Animation | undefined
let delayTimer: ReturnType<typeof setTimeout> | undefined
let endTimer: ReturnType<typeof setTimeout> | undefined

const isTouch = (event: PointerEvent): boolean => event.pointerType === 'touch'

function isDisabled(): boolean {
  return !!host.value?.matches(':disabled, [data-disabled]')
}

function shouldReact(event: PointerEvent): boolean {
  if (isDisabled() || !event.isPrimary)
    return false
  if (startEvent && startEvent.pointerId !== event.pointerId)
    return false
  return isTouch(event) || event.buttons === 1
}

function startPress(event?: PointerEvent): void {
  const el = wave.value
  const surface = el?.parentElement
  if (!el || !surface)
    return
  clearTimeout(endTimer)
  pressed.value = true
  grow?.cancel()

  const { width, height, left, top } = surface.getBoundingClientRect()
  const largest = Math.max(width, height)
  const softEdge = Math.max(0.35 * largest, 75)
  const initial = Math.max(Math.floor(largest * 0.2), 1)
  const scale = (Math.hypot(width, height) + 10 + softEdge) / initial
  // A press on the label next to a control starts the wave in the middle of it.
  const inside = event && event.clientX >= left && event.clientX <= left + width && event.clientY >= top && event.clientY <= top + height
  const origin = inside
    ? { x: event.clientX - left, y: event.clientY - top }
    : { x: width / 2, y: height / 2 }

  el.style.width = el.style.height = `${initial}px`
  if (typeof el.animate !== 'function')
    return
  grow = el.animate(
    {
      transform: [
        `translate(${origin.x - initial / 2}px, ${origin.y - initial / 2}px) scale(1)`,
        `translate(${(width - initial) / 2}px, ${(height - initial) / 2}px) scale(${scale})`,
      ],
    },
    {
      duration: reducedMotion.value === 'reduce'
        ? 0
        : GROW_MS,
      easing: 'cubic-bezier(0.2, 0, 0, 1)',
      fill: 'forwards',
    },
  )
  // Cancelling rejects `finished`; that is expected, not an error.
  grow.finished.catch(() => {})
}

function endPress(): void {
  startEvent = undefined
  phase = 'idle'
  const animation = grow
  const elapsed = typeof animation?.currentTime === 'number'
    ? animation.currentTime
    : Infinity
  if (elapsed >= MINIMUM_PRESS_MS) {
    pressed.value = false
    return
  }
  // A quick tap still shows the wave long enough to be seen.
  endTimer = setTimeout(() => {
    if (grow === animation)
      pressed.value = false
  }, MINIMUM_PRESS_MS - elapsed)
}

const target = computed(() => (look.value === 'wave'
  ? host.value
  : null))
const passive = { passive: true }

useEventListener(target, 'pointerdown', (event: PointerEvent) => {
  if (!shouldReact(event))
    return
  startEvent = event
  if (!isTouch(event)) {
    phase = 'waiting-for-click'
    startPress(event)
    return
  }
  // Wait briefly on touch so a scroll gesture does not flash a ripple.
  phase = 'touch-delay'
  delayTimer = setTimeout(() => {
    if (phase !== 'touch-delay')
      return
    phase = 'holding'
    startPress(event)
  }, TOUCH_DELAY_MS)
}, passive)

useEventListener(target, 'pointerup', (event: PointerEvent) => {
  if (isDisabled() || !event.isPrimary)
    return
  if (phase === 'holding') {
    phase = 'waiting-for-click'
  }
  else if (phase === 'touch-delay') {
    phase = 'waiting-for-click'
    startPress(startEvent)
  }
}, passive)

useEventListener(target, 'click', () => {
  if (isDisabled())
    return
  if (phase === 'waiting-for-click') {
    endPress()
  }
  else if (phase === 'idle') {
    // Keyboard activation: no pointer, so the wave starts from the centre.
    startPress()
    endPress()
  }
}, passive)

useEventListener(target, ['pointerleave', 'pointercancel', 'contextmenu'], () => {
  if (phase !== 'idle')
    endPress()
}, passive)

onScopeDispose(() => {
  clearTimeout(delayTimer)
  clearTimeout(endTimer)
  grow?.cancel()
})
</script>

<template>
  <span
    v-if="mode !== 'none'"
    aria-hidden="true"
    :data-mz-ripple="mode"
    :data-mz-motion="motionAttr"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <span
      v-if="look === 'wave'"
      ref="wave"
      :data-pressed="pressed ? '' : undefined"
      :class="ui.wave({ class: props.ui?.wave })"
    />
  </span>
</template>
