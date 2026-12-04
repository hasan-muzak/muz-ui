import type { Ref } from 'vue'
import { useEventListener, useMutationObserver, usePreferredReducedMotion, useResizeObserver } from '@vueuse/core'
import { onMounted, ref } from 'vue'

const CURRENT = '[role="tab"][aria-selected="true"], [aria-current="page"]'
/** How much of the next tab stays in sight. */
const MARGIN = 48

/**
 * Moves the mark of the selected tab, and the bar when it scrolls.
 *
 * As in Material Web, every tab has its own mark, which CSS shows on the selected
 * one. It is there before any script runs and never has to be measured. Only the
 * change is animated: the new mark starts where the old one was. A router link
 * selects itself, so the attributes are watched and not the model.
 */
export function useIndicator(list: Ref<HTMLElement | null>, still: () => boolean) {
  const reducedMotion = usePreferredReducedMotion()
  const moves = (): boolean => !still() && reducedMotion.value !== 'reduce'
  const more = ref({ start: false, end: false })
  let current: HTMLElement | null = null

  function measure(): void {
    const el = list.value
    if (!el)
      return
    const room = el.scrollWidth - el.clientWidth
    const position = Math.abs(el.scrollLeft)
    const next = { start: position > 1, end: position < room - 1 }
    if (next.start !== more.value.start || next.end !== more.value.end)
      more.value = next
  }

  /** Scrolls the bar and nothing around it. */
  function reveal(tab: Element, behavior: ScrollBehavior): void {
    const el = list.value!
    const bar = el.getBoundingClientRect()
    const box = tab.getBoundingClientRect()
    const by = (from: number, to: number, start: number, end: number, margin: number): number => {
      if (from - margin < start)
        return from - margin - start
      return to + margin > end
        ? to + margin - end
        : 0
    }
    if (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight) {
      el.scrollBy?.({
        left: by(box.left, box.right, bar.left, bar.right, MARGIN),
        top: by(box.top, box.bottom, bar.top, bar.bottom, 0),
        behavior,
      })
    }
  }

  function slide(from: Element, to: HTMLElement): void {
    const a = from.getBoundingClientRect()
    const b = to.getBoundingClientRect()
    if (!a.width || !b.width || typeof to.animate !== 'function')
      return
    const isRtl = getComputedStyle(to).direction === 'rtl'
    const x = isRtl
      ? a.right - b.right
      : a.left - b.left
    // Its size and not a scale, which would stretch the corners.
    to.animate([
      { translate: `${x}px ${a.top - b.top}px`, width: `${a.width}px`, height: `${a.height}px` },
      { translate: '0 0', width: `${b.width}px`, height: `${b.height}px` },
    ], { duration: 250, easing: 'cubic-bezier(0.3, 0, 0, 1)' })
  }

  function update(): void {
    const next = list.value?.querySelector<HTMLElement>(CURRENT) ?? null
    measure()
    if (next === current)
      return
    const from = current?.isConnected
      ? current.querySelector('[data-mz-indicator]')
      : null
    const to = next?.querySelector<HTMLElement>('[data-mz-indicator]')
    if (from && to && moves())
      slide(from, to)
    if (next) {
      reveal(next, current && moves()
        ? 'smooth'
        : 'instant')
    }
    current = next
  }

  onMounted(update)
  useMutationObserver(list, update, {
    subtree: true,
    childList: true,
    attributeFilter: ['aria-selected', 'aria-current'],
  })
  useResizeObserver(list, measure)
  useEventListener(list, 'scroll', measure, { passive: true })
  // The browser is content with a part of the focused tab.
  useEventListener(list, 'focusin', (event: FocusEvent) => {
    const tab = (event.target as Element).closest('[data-mz-tab]')
    if (tab)
      reveal(tab, 'instant')
  })

  return {
    /** Whether there are tabs out of sight, before and after. */
    more,
    scroll(direction: 1 | -1): void {
      const el = list.value!
      const isRtl = getComputedStyle(el).direction === 'rtl'
      el.scrollBy({
        left: direction * (isRtl
          ? -1
          : 1) * el.clientWidth * 0.8,
        behavior: moves()
          ? 'smooth'
          : 'instant',
      })
    },
  }
}
