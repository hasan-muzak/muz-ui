let returning = false

/** Called right before a closing modal gives focus back. */
export function markFocusReturn(): void {
  returning = true
  // Reka moves focus in a timeout of its own, which starts right after this one.
  setTimeout(() => setTimeout(() => {
    returning = false
  }))
}

/** Focus is moving because a modal closed, not because someone moved it. */
export function isFocusReturning(): boolean {
  return returning
}
