import type { Ref } from 'vue'
import { nextTick, onBeforeUnmount } from 'vue'

/**
 * What a tag and a chip have in common when they can be removed. The list they
 * come from belongs to the app, so they only ask, and never hide themselves.
 */
export function useRemoval(root: Readonly<Ref<HTMLElement | null>>, options: {
  enabled: () => boolean
  remove: () => void
}): { onKeydown: (event: KeyboardEvent) => void } {
  // Otherwise removing one with the keyboard puts focus back at the top of the page.
  onBeforeUnmount(() => {
    const el = root.value
    const active = document.activeElement
    if (!el || !active || !el.contains(active))
      return
    const next = neighbour(el)
    const target = (active.hasAttribute('data-mz-remove')
      ? undefined
      : next?.querySelector<HTMLElement>('[data-mz-action]')) ?? next?.querySelector<HTMLElement>('[data-mz-remove]')
    nextTick(() => {
      const now = document.activeElement
      if (target?.isConnected && (!now || now === document.body || el.contains(now)))
        target.focus()
    })
  })

  return {
    onKeydown(event) {
      if ((event.key !== 'Delete' && event.key !== 'Backspace') || !options.enabled())
        return
      event.preventDefault()
      options.remove()
    },
  }
}

/** The next one in the same list, or the one before. Looks no further than a few elements up. */
function neighbour(el: HTMLElement): HTMLElement | undefined {
  let scope = el.parentElement
  for (let level = 0; scope && level < 3; level++, scope = scope.parentElement) {
    const all = [
      ...scope.querySelectorAll<HTMLElement>('[data-mz-removable]'),
    ]
    if (all.length > 1) {
      const index = all.indexOf(el)
      return all[index + 1] ?? all[index - 1]
    }
  }
  return undefined
}
