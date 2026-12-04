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
