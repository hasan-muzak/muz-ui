import type { InjectionKey, Ref } from 'vue'
import { computed, inject, onMounted, onScopeDispose, provide, ref, shallowRef, watch } from 'vue'
import { markFocusReturn } from './focusReturn'

/** Sent before an overlay closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type OverlayCloseEvent<Reason extends string> = CustomEvent<{ reason: Reason }>

interface OverlayContext {
  open: Ref<boolean>
  /** It, or one around it, has an overlay over the page. */
  covers: Ref<boolean>
  /** A drawer opened (1) or closed (-1) somewhere inside. */
  stack: (change: 1 | -1) => void
  /** A popover opened (1) or closed (-1) in this one. */
  popup: (change: 1 | -1) => void
}
const OVERLAY: InjectionKey<OverlayContext> = Symbol('muz.overlay')

/** A menu item is gone by the time focus comes back to it. What opened its menu is still there. */
function outsideMenus(element: HTMLElement): HTMLElement {
  for (let menu = element.closest('[role="menu"]'); menu; menu = element.closest('[role="menu"]')) {
    const trigger = document.getElementById(menu.getAttribute('aria-labelledby') ?? '')
    if (!trigger || menu.contains(trigger))
      break
    element = trigger
  }
  return element
}

/**
 * What dialogs, drawers and popovers have in common: leaving the page, asking
 * before closing, where focus goes, and being inside one another to any depth.
 */
export function useOverlay<Reason extends string>(open: Ref<boolean>, options: {
  kind: 'dialog' | 'drawer' | 'popover'
  onClose: (event: OverlayCloseEvent<Reason>) => void
  onClosed: () => void
  /** Whether it covers the page. By default everything but a popover does. */
  covers?: () => boolean
}) {
  const outer = inject(OVERLAY, undefined)

  /** Drawers open inside this one, at any depth. */
  const stacked = ref(0)
  /** Popovers open inside this one. A press outside is meant for them. */
  const popups = ref(0)
  /** The page is already covered, so another full overlay would hide what is below as well. */
  const covered = computed(() => outer?.covers.value ?? false)
  provide(OVERLAY, {
    open,
    covers: computed(() => covered.value || (options.covers?.() ?? options.kind !== 'popover')),
    stack(change) {
      stacked.value += change
      outer?.stack(change)
    },
    popup(change) {
      options.kind === 'popover'
        ? outer?.popup(change)
        : popups.value += change
    },
  })

  let counted = false
  function count(isOpen: boolean): void {
    if (counted === isOpen)
      return
    counted = isOpen
    const change = isOpen
      ? 1
      : -1
    if (options.kind === 'drawer')
      outer?.stack(change)
    if (options.kind === 'popover')
      outer?.popup(change)
  }
  onMounted(() => count(open.value))
  onScopeDispose(() => count(false))

  /** In the page: open, or still animating out. A closed overlay leaves nothing in `<body>`. */
  const present = ref(open.value)
  /** What had focus when it opened. */
  const opener = shallowRef<HTMLElement>()
  let fromMenu = false
  watch(open, (isOpen) => {
    count(isOpen)
    if (!isOpen)
      return
    present.value = true
    const active = document.activeElement
    opener.value = active instanceof HTMLElement && active !== document.body
      ? outsideMenus(active)
      : undefined
    fromMenu = !!opener.value && opener.value !== active
  }, { flush: 'sync' })

  // Nothing stays open inside a closed overlay. Otherwise it would disappear
  // without its exit, and be back when the outer one opens again.
  if (outer) {
    watch(outer.open, (isOpen) => {
      if (!isOpen)
        open.value = false
    })
  }

  return {
    present,
    opener,
    stacked,
    popups,
    covered,
    onAfterLeave(): void {
      if (open.value || !present.value)
        return
      present.value = false
      options.onClosed()
    },
    /** Ask, then close. Returns whether it closed. */
    close(reason: Reason): boolean {
      const request: OverlayCloseEvent<Reason> = new CustomEvent('close', {
        cancelable: true,
        detail: { reason },
      })
      options.onClose(request)
      if (request.defaultPrevented)
        return false
      open.value = false
      return true
    },
    /**
     * When an overlay closes together with the one it is in, focus belongs to what
     * opened the outer one, not to an element about to disappear with it.
     */
    onCloseAutoFocus(event: Event): void {
      markFocusReturn()
      if (outer && !outer.open.value) {
        event.preventDefault()
      }
      else if (fromMenu) {
        event.preventDefault()
        opener.value?.focus({ preventScroll: true })
      }
    },
  }
}
