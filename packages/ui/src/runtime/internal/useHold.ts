import type { MaybeRefOrGetter } from 'vue'
import { useEventListener, useIntervalFn, useTimeoutFn } from '@vueuse/core'
import { toValue } from 'vue'

/**
 * For a button that does something again and again while it is held down. `action`
 * returns whether there is more to do. Listeners for the button are returned.
 */
export function useHold(action: () => boolean, canHold: MaybeRefOrGetter<boolean> = true): Record<string, (event: any) => void> {
  /** The press has done its work, and the click that follows is part of it. */
  let isDone = false
  const repeat = useIntervalFn(() => {
    isDone = true
    if (!action())
      stop()
  }, 60, { immediate: false })
  const delay = useTimeoutFn(() => repeat.resume(), 400, { immediate: false })
  function stop(): void {
    delay.stop()
    repeat.pause()
  }
  // Not on the button: it is disabled at the last number, and the pointer may have left it.
  useEventListener(['pointerup', 'pointercancel', 'blur'], stop)

  return {
    onPointerdown(event: PointerEvent) {
      if (event.button !== 0 || !toValue(canHold))
        return
      // A finger may be about to scroll, so that waits for the click.
      isDone = event.pointerType === 'mouse' && (action(), true)
      delay.start()
    },
    onClick() {
      if (!isDone)
        action()
      isDone = false
    },
    // The menu that a long press opens.
    onContextmenu(event: Event) {
      event.preventDefault()
    },
  }
}
