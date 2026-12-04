import { flushPromises } from '@vue/test-utils'
import { createMuz } from '../src/runtime'

export function withMuz(options = {}) {
  return {
    attachTo: document.body,
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
  }
}

export function button(label: string): HTMLButtonElement {
  return [
    ...document.querySelectorAll<HTMLButtonElement>('button'),
  ].find(el => (el.getAttribute('aria-label') ?? '') === label || el.textContent!.trim() === label)!
}

/** Let Vue render and Reka's timeouts run. */
export async function settle(): Promise<void> {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 5))
  await flushPromises()
}

export async function press(key: string): Promise<void> {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await settle()
}
