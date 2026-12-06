<script setup lang="ts">
import { useClipboard, useEventListener, useScrollLock } from '@vueuse/core'
import { FocusScope } from 'reka-ui'

/**
 * A preview that fills the window, with its controls in a panel beside it: the full screen of
 * the playground, and the landing studio. The panel docks on either side or floats over the
 * preview, can be resized by its edge (pointer or arrow keys) and folded away. The code is a
 * sheet under the preview, closed until asked for. `phone` shows the preview 390px wide.
 *
 * `closable` is for a view opened from a page: it is a modal dialog, keeps focus inside, locks
 * the page's scroll, closes on Escape and gives focus back to what opened it.
 */
const props = withDefaults(defineProps<{
  /** Name of the view, in its bar and for screen readers. */
  title: string
  /** Opened from a page: a dialog with a close button, closed by Escape. */
  closable?: boolean
  /** The code of what is shown. Adds a code sheet and a copy button. */
  code?: string
  codeLang?: string
  /** Label of the panel. */
  panelTitle?: string
}>(), {
  codeLang: 'vue-html',
  panelTitle: 'Props',
})

const open = defineModel<boolean>('open', { default: true })
/** The preview 390px wide, the width of a phone, in a frame. */
const phone = defineModel<boolean>('phone', { default: false })
const panelOpen = defineModel<boolean>('panelOpen', { default: true })
/** Where the panel is: docked on a side, or floating over the preview. */
const dock = defineModel<'left' | 'right' | 'float'>('dock', { default: 'right' })

const showCode = ref(false)
const panel = ref<HTMLElement>()
const closeButton = ref<{ $el: HTMLElement }>()

// ── Scroll lock ──────────────────────────────────────────────────────────────────────────
// The page under a closable view must not scroll; `document` is only read after mounting.
const body = ref<HTMLElement | null>(null)
const locked = useScrollLock(body)
onMounted(() => {
  body.value = document.body
  locked.value = true
})
onBeforeUnmount(() => {
  locked.value = false
})

/** Escape closes, unless a menu or dialog of the preview is open: that one closes first. */
function onKeydown(event: KeyboardEvent): void {
  if (!props.closable || event.key !== 'Escape' || event.defaultPrevented)
    return
  if (document.querySelector('[data-dismissable-layer]'))
    return
  event.preventDefault()
  open.value = false
}

/** Focus goes to the close button when the view opens, so Escape and Tab start from there. */
function onMountFocus(event: Event): void {
  event.preventDefault()
  if (props.closable)
    nextTick(() => closeButton.value?.$el.focus())
}

// ── Panel width ──────────────────────────────────────────────────────────────────────────
// Measured from the pointer, so in pixels; unset until the edge is first moved.
const MIN_WIDTH = 240
const width = ref<number>()
const maxWidth = (): number => Math.max(MIN_WIDTH, window.innerWidth * 0.6)
const clamp = (value: number): number => Math.round(Math.min(maxWidth(), Math.max(MIN_WIDTH, value)))

let dragging = false
function onHandleDown(event: PointerEvent): void {
  dragging = true
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}
function onHandleMove(event: PointerEvent): void {
  if (!dragging || !panel.value)
    return
  const box = panel.value.getBoundingClientRect()
  width.value = clamp(dock.value === 'left'
    ? event.clientX - box.left
    : box.right - event.clientX)
}
function onHandleUp(): void {
  dragging = false
}
function onHandleKey(event: KeyboardEvent): void {
  const step = event.shiftKey
    ? 64
    : 16
  const current = width.value ?? panel.value?.offsetWidth ?? 288
  // The arrow that points away from the panel's side makes it wider.
  const grow = dock.value === 'left'
    ? 'ArrowRight'
    : 'ArrowLeft'
  const shrink = dock.value === 'left'
    ? 'ArrowLeft'
    : 'ArrowRight'
  if (event.key === grow)
    width.value = clamp(current + step)
  else if (event.key === shrink)
    width.value = clamp(current - step)
  else
    return
  event.preventDefault()
}
// A narrower window must not leave the panel wider than it allows.
useEventListener('resize', () => {
  if (width.value !== undefined)
    width.value = clamp(width.value)
})

const { copy, copied } = useClipboard({ copiedDuring: 1500 })

const DOCKS = [
  { value: 'left', icon: 'left_panel_open', label: 'Dock the panel on the left' },
  { value: 'float', icon: 'picture_in_picture', label: 'Float the panel over the preview' },
  { value: 'right', icon: 'right_panel_open', label: 'Dock the panel on the right' },
] as const
</script>

<template>
  <FocusScope
    :trapped="props.closable"
    :loop="props.closable"
    :role="props.closable ? 'dialog' : undefined"
    :aria-modal="props.closable ? 'true' : undefined"
    :aria-label="props.closable ? props.title : undefined"
    class="fixed inset-0 z-40 flex flex-col bg-app text-xs text-on-surface"
    @mount-auto-focus="onMountFocus"
    @keydown="onKeydown"
  >
    <div class="flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b border-outline-variant bg-surface px-2">
      <slot name="start">
        <span class="truncate px-2 font-mono text-label-lg">{{ props.title }}</span>
      </slot>
      <slot name="toolbar" />
      <span class="mr-auto" />
      <slot name="settings">
        <DocsSettings compact class="flex-nowrap" />
      </slot>
      <span class="mx-1 h-5 w-px shrink-0 bg-outline-variant" />
      <MButton
        size="sm"
        color="secondary"
        icon="smartphone"
        :variant="phone ? 'tonal' : 'text'"
        :aria-pressed="phone"
        aria-label="Phone width"
        title="Show the preview at the width of a phone (390px)"
        @click="phone = !phone"
      />
      <template v-if="props.code !== undefined">
        <MButton
          size="sm"
          color="secondary"
          icon="code"
          :variant="showCode ? 'tonal' : 'text'"
          :aria-pressed="showCode"
          aria-label="Show the code"
          title="Show the code"
          @click="showCode = !showCode"
        />
        <MButton
          size="sm"
          color="secondary"
          variant="text"
          :icon="copied ? 'check' : 'content_copy'"
          title="Copy the code"
          @click="copy(props.code)"
        >
          {{ copied ? 'Copied' : 'Copy code' }}
        </MButton>
      </template>
      <MButton
        size="sm"
        color="secondary"
        :icon="dock === 'left' ? 'left_panel_open' : 'right_panel_open'"
        :variant="panelOpen ? 'tonal' : 'text'"
        :aria-pressed="panelOpen"
        :aria-label="`Show the ${props.panelTitle.toLowerCase()} panel`"
        :title="panelOpen ? 'Hide the panel' : 'Show the panel'"
        @click="panelOpen = !panelOpen"
      />
      <MButton
        v-if="props.closable"
        ref="closeButton"
        size="sm"
        color="secondary"
        variant="text"
        icon="close_fullscreen"
        aria-label="Exit full screen"
        title="Exit full screen (Escape)"
        @click="open = false"
      />
    </div>

    <div class="relative flex min-h-0 grow" :class="dock === 'left' ? 'flex-row-reverse' : ''">
      <div class="flex min-w-0 grow flex-col">
        <div class="min-h-0 grow" :class="phone ? 'bg-surface-container px-4 py-4' : ''">
          <!-- The scroller of the preview, in both widths, so a sticky header inside keeps it. -->
          <div
            data-docs-stage
            class="h-full overflow-auto bg-background"
            :class="phone ? 'mx-auto w-[24.375rem] max-w-full rounded-xl border border-outline-variant shadow-elevation-3' : ''"
          >
            <slot />
          </div>
        </div>
        <div v-if="props.code !== undefined && showCode" class="max-h-[40%] shrink-0 overflow-auto border-t border-outline-variant">
          <MCodeBlock :code="props.code" :lang="props.codeLang" :ui="{ root: 'rounded-none border-0 bg-surface-container-low' }" />
        </div>
      </div>

      <aside
        v-if="panelOpen"
        ref="panel"
        :aria-label="props.panelTitle"
        class="flex shrink-0 flex-col bg-surface-container-low"
        :class="[
          dock === 'float'
            ? 'absolute top-3 right-3 bottom-3 z-10 overflow-clip rounded-lg border border-outline-variant shadow-elevation-3'
            : 'relative',
          dock === 'left' ? 'border-r border-outline-variant' : '',
          dock === 'right' ? 'border-l border-outline-variant' : '',
          width === undefined ? 'w-72' : '',
        ]"
        :style="width === undefined ? undefined : { width: `${width}px` }"
      >
        <!-- The edge that resizes the panel: the one facing the preview. -->
        <div
          role="separator"
          tabindex="0"
          aria-orientation="vertical"
          aria-label="Width of the panel"
          :aria-valuenow="width"
          :aria-valuemin="MIN_WIDTH"
          class="absolute inset-y-0 z-10 w-2 cursor-col-resize touch-none outline-primary after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-transparent hover:after:bg-primary focus-visible:outline-2 focus-visible:after:bg-primary"
          :class="dock === 'left' ? '-right-1' : '-left-1'"
          @pointerdown="onHandleDown"
          @pointermove="onHandleMove"
          @pointerup="onHandleUp"
          @pointercancel="onHandleUp"
          @keydown="onHandleKey"
        />
        <div class="flex h-9 shrink-0 items-center gap-0.5 border-b border-outline-variant px-2">
          <span class="mr-auto truncate text-label-lg">{{ props.panelTitle }}</span>
          <slot name="panel-actions" />
          <MButton
            v-for="option in DOCKS"
            :key="option.value"
            size="sm"
            color="secondary"
            :icon="option.icon"
            :variant="dock === option.value ? 'tonal' : 'text'"
            :aria-pressed="dock === option.value"
            :aria-label="option.label"
            :title="option.label"
            @click="dock = option.value"
          />
          <MButton size="sm" color="secondary" variant="text" icon="close" aria-label="Hide the panel" title="Hide the panel" @click="panelOpen = false" />
        </div>
        <div class="min-h-0 grow overflow-y-auto overscroll-contain">
          <slot name="panel" />
        </div>
      </aside>
    </div>
  </FocusScope>
</template>
