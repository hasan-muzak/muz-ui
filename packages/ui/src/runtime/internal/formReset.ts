import { useEventListener } from '@vueuse/core'

/**
 * Run `callback` after the form around `element` was reset. The browser resets
 * the native inputs only, so without this the model and the screen disagree.
 */
export function onFormReset(element: () => HTMLElement | null | undefined, callback: () => void): void {
  const form = (): HTMLFormElement | null | undefined => {
    const el = element()
    // An input can belong to a form it is not in. No `instanceof`: this also runs on the server.
    return (el as HTMLInputElement | null | undefined)?.form ?? el?.closest('form')
  }
  useEventListener(form, 'reset', (event) => {
    // The browser resets the inputs after this event.
    setTimeout(() => {
      if (!event.defaultPrevented)
        callback()
    })
  })
}
