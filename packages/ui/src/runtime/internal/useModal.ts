import type { InjectionKey, Ref } from 'vue'
import { computed, inject, onScopeDispose, provide, ref, shallowRef, watch } from 'vue'
import { markFocusReturn } from './focusReturn'

/** Sent before a modal closes. `event.detail.reason` says why; `event.preventDefault()` keeps it open. */
export type ModalCloseEvent<Reason extends string> = CustomEvent<{ reason: Reason }>

interface ModalContext {
  open: Ref<boolean>
  /** It, or one around it, has an overlay over the page. */
  covers: Ref<boolean>
  /** A drawer opened (1) or closed (-1) somewhere inside. */
  stack: (change: 1 | -1) => void
}
const MODAL: InjectionKey<ModalContext> = Symbol('muz.modal')

/**
 * What a dialog and a drawer have in common: leaving the page, asking before
 * closing, where focus goes, and being inside one another to any depth.
 */
export function useModal<Reason extends string>(open: Ref<boolean>, options: {
  onClose: (event: ModalCloseEvent<Reason>) => void
  onClosed: () => void
  /** Whether it has an overlay. @default true */
  overlay?: () => boolean
  /** Push the drawers around it back while it is open. */
  stacks?: boolean
}) {
  const outer = inject(MODAL, undefined)

  /** Drawers open inside this one, at any depth. */
  const stacked = ref(0)
  /** The page is already covered, so another full overlay would hide the modal below as well. */
  const covered = computed(() => outer?.covers.value ?? false)
  provide(MODAL, {
    open,
    covers: computed(() => covered.value || (options.overlay?.() ?? true)),
    stack(change) {
      stacked.value += change
      outer?.stack(change)
    },
  })

  let counted = false
  function count(isOpen: boolean): void {
    if (!options.stacks || counted === isOpen)
      return
    counted = isOpen
    outer?.stack(isOpen
      ? 1
      : -1)
  }
  onScopeDispose(() => count(false))

  /** In the page: open, or still animating out. A closed modal leaves nothing in `<body>`. */
  const present = ref(open.value)
  /** What had focus when the modal opened. */
  const opener = shallowRef<HTMLElement>()
  watch(open, (isOpen) => {
    count(isOpen)
    if (!isOpen)
      return
    present.value = true
    const active = document.activeElement
    opener.value = active instanceof HTMLElement && active !== document.body
      ? active
      : undefined
  }, { flush: 'sync' })

  // Nothing stays open inside a closed modal. Otherwise it would disappear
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
    covered,
    onAfterLeave(): void {
      if (open.value || !present.value)
        return
      present.value = false
      options.onClosed()
    },
    /** Ask, then close. Returns whether it closed. */
    close(reason: Reason): boolean {
      const request: ModalCloseEvent<Reason> = new CustomEvent('close', {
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
     * When a modal closes together with the one it is in, focus belongs to what
     * opened the outer one, not to an element about to disappear with it.
     */
    onCloseAutoFocus(event: Event): void {
      markFocusReturn()
      if (outer && !outer.open.value)
        event.preventDefault()
    },
  }
}
