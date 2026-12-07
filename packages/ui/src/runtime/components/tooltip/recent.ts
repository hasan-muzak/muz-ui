/** How long after one tooltip has closed the next one still opens without a delay. */
const SKIP_DELAY = 300

// Shared by every tooltip on the page. Only changed when one opens or closes, which the server never does.
let shown = 0
let lastHidden = Number.NEGATIVE_INFINITY

/** Reports one tooltip opening and closing. Repeated calls with the same state count once. */
export function trackTooltip(): (isOpen: boolean) => void {
  let counted = false
  return (isOpen) => {
    if (isOpen === counted)
      return
    counted = isOpen
    if (isOpen) {
      shown++
    }
    else {
      shown--
      lastHidden = performance.now()
    }
  }
}

/** Another tooltip is open or has only just closed, so someone is reading them one by one. */
export function isBrowsingTooltips(): boolean {
  return shown > 0 || performance.now() - lastHidden < SKIP_DELAY
}

/** Tooltips still fading out, each with a way to be gone at once. */
const leaving = new Set<() => void>()

/**
 * A tooltip that is fading out: when another opens before it is gone, it goes at once, so
 * moving quickly over a row of them shows one bubble, not a trail. Returns the way to stop
 * waiting, for when it is gone by itself or opens again.
 */
export function leaveTooltip(cut: () => void): () => void {
  leaving.add(cut)
  return () => leaving.delete(cut)
}

/** One tooltip opens: the ones still fading out go at once. */
export function cutLeavingTooltips(): void {
  for (const cut of leaving)
    cut()
  leaving.clear()
}
